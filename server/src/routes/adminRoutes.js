
import { Router } from 'express'
import mongoose from 'mongoose'
import Submission from '../models/Submission.js'
import Hero from '../models/Hero.js'
import { protect, requireAdmin } from '../middleware/auth.js'
import { AppError } from '../utils/AppError.js'

const adminRouter = Router()

// All admin routes require authentication and administrator access.
adminRouter.use(protect, requireAdmin)

// GET /api/admin/submissions
// List pending submissions for editorial review.
adminRouter.get('/submissions', async (req, res, next) => {
  try {
    const submissions = await Submission.find({ reviewStatus: 'pending' })
      .populate('contributor', 'name email')
      .sort({ createdAt: 1 })
      .lean()

    res.json({
      success: true,
      count: submissions.length,
      data: submissions,
    })
  } catch (error) {
    next(error)
  }
})

// PATCH /api/admin/submissions/:id/review
// Approve or reject a contributor submission.
adminRouter.patch('/submissions/:id/review', async (req, res, next) => {
  try {
    const { id } = req.params
    const { decision, reviewNotes = '' } = req.body

    if (!mongoose.isValidObjectId(id)) {
      throw new AppError('Invalid submission ID.', 400, 'INVALID_ID')
    }

    if (!['approved', 'rejected'].includes(decision)) {
      throw new AppError(
        'Decision must be approved or rejected.',
        400,
        'INVALID_REVIEW_DECISION',
      )
    }

    if (typeof reviewNotes !== 'string' || reviewNotes.length > 2000) {
      throw new AppError('Review notes must be under 2000 characters.', 400)
    }

    const submission = await Submission.findOne({
      _id: id,
      reviewStatus: 'pending',
    })

    if (!submission) {
      throw new AppError(
        'Pending submission not found.',
        404,
        'SUBMISSION_NOT_FOUND',
      )
    }

    if (decision === 'approved') {
      const sourceName = submission.heroName.en || submission.heroName.om
      const slug = sourceName
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')

      if (!slug) {
        throw new AppError('A valid hero name is required.', 400)
      }

      const existingHero = await Hero.findOne({ slug })

      if (existingHero) {
        throw new AppError(
          'A hero with this slug already exists. Resolve the duplicate before approval.',
          409,
          'DUPLICATE_HERO',
        )
      }

      await Hero.create({
        name: submission.heroName,
        biography: submission.biography,
        summary: submission.summary,
        historicalPeriod: submission.historicalPeriod,
        region: submission.region,
        categories: submission.categories,
        sources: submission.sources,
        slug,
        publicationStatus: 'approved',
      })
    }

    submission.reviewStatus = decision
    submission.reviewNotes = reviewNotes.trim()
    submission.reviewedBy = req.user._id
    submission.reviewedAt = new Date()

    await submission.save()

    res.json({
      success: true,
      message: `Submission ${decision} successfully.`,
      data: {
        id: submission._id,
        reviewStatus: submission.reviewStatus,
        reviewedAt: submission.reviewedAt,
      },
    })
  } catch (error) {
    next(error)
  }
})

export default adminRouter
