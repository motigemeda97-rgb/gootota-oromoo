
import { Router } from 'express'
import Submission from '../models/Submission.js'
import { protect } from '../middleware/auth.js'

const router = Router()

// POST /api/submissions
// Submit a historical biography.
router.post('/', protect, async (req, res, next) => {
  try {
    const {
      heroName,
      biography,
      summary,
      historicalPeriod,
      region,
      categories,
      sources,
      additionalNotes,
    } = req.body

    const validLocalizedText = (value) =>
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      typeof value.en === 'string' &&
      typeof value.om === 'string'

    if (
      !validLocalizedText(heroName) ||
      !validLocalizedText(biography) ||
      !validLocalizedText(summary)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Hero name, biography, and summary are required in both languages.',
      })
    }

    if (
      !heroName.en.trim() ||
      !heroName.om.trim() ||
      !biography.en.trim() ||
      !biography.om.trim() ||
      !summary.en.trim() ||
      !summary.om.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Required English and Afaan Oromoo fields cannot be empty.',
      })
    }

    if (
      !Array.isArray(sources) ||
      sources.length === 0 ||
      sources.length > 20
    ) {
      return res.status(400).json({
        success: false,
        message: 'Provide between 1 and 20 historical sources.',
      })
    }

    const validSources = sources.every(
      (source) =>
        source &&
        typeof source.title === 'string' &&
        source.title.trim().length > 0 &&
        source.title.trim().length <= 200 &&
        (source.publisher === undefined ||
          typeof source.publisher === 'string') &&
        (source.url === undefined || typeof source.url === 'string')
    )

    if (!validSources) {
      return res.status(400).json({
        success: false,
        message: 'Every source must have a valid title.',
      })
    }

    if (
      categories !== undefined &&
      (!Array.isArray(categories) ||
        categories.length > 20 ||
        !categories.every(
          (category) =>
            typeof category === 'string' &&
            category.trim().length > 0 &&
            category.length <= 60
        ))
    ) {
      return res.status(400).json({
        success: false,
        message: 'Categories must be a valid list of up to 20 labels.',
      })
    }

    if (
      additionalNotes !== undefined &&
      (typeof additionalNotes !== 'string' ||
        additionalNotes.length > 2000)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Additional notes must be text under 2000 characters.',
      })
    }

    const submission = await Submission.create({
      contributor: req.user._id,
      heroName,
      biography,
      summary,
      historicalPeriod,
      region,
      categories,
      sources,
      additionalNotes,
      reviewStatus: 'pending',
    })

    return res.status(201).json({
      success: true,
      message: 'Historical contribution submitted for review.',
      data: {
        id: submission._id,
        heroName: submission.heroName,
        reviewStatus: submission.reviewStatus,
        createdAt: submission.createdAt,
      },
    })
  } catch (error) {
    next(error)
  }
})

// GET /api/submissions/mine
// A contributor can only see their own submissions.
router.get('/mine', protect, async (req, res, next) => {
  try {
    const submissions = await Submission.find({
      contributor: req.user._id,
    })
      .select('-reviewNotes')
      .sort({ createdAt: -1 })
      .lean()

    return res.json({
      success: true,
      count: submissions.length,
      data: submissions,
    })
  } catch (error) {
    next(error)
  }
})

export default router
