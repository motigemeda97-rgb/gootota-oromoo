
import { Router } from 'express'
import mongoose from 'mongoose'
import Hero from '../models/Hero.js'

const router = Router()

// GET /api/heroes
// Browse approved heroes
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1)
    const limit = Math.min(
      50,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 12)
    )

    const { search, category } = req.query

    const filter = { publicationStatus: 'approved' }

    if (category) {
      filter.categories = category
    }

    if (search?.trim()) {
      filter.$text = { $search: search.trim() }
    }

    const [heroes, total] = await Promise.all([
      Hero.find(filter)
        .select('-sources')
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Hero.countDocuments(filter),
    ])

    res.json({
      success: true,
      data: heroes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    next(error)
  }
})

// GET /api/heroes/:slug
// View one approved hero
router.get('/:slug', async (req, res, next) => {
  try {
    const hero = await Hero.findOne({
      slug: req.params.slug,
      publicationStatus: 'approved',
    }).lean()

    if (!hero) {
      return res.status(404).json({
        success: false,
        message: 'Hero not found.',
      })
    }

    res.json({
      success: true,
      data: hero,
    })
  } catch (error) {
    next(error)
  }
})

export default router
