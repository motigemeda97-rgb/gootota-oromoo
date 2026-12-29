
import mongoose from 'mongoose'

const localizedTextSchema = new mongoose.Schema(
  {
    en: {
      type: String,
      trim: true,
      default: '',
    },
    om: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { _id: false }
)

const contributionSchema = new mongoose.Schema(
  {
    title: {
      type: localizedTextSchema,
      required: true,
    },
    description: {
      type: localizedTextSchema,
      required: true,
    },
  },
  { _id: false }
)

const sourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    publisher: {
      type: String,
      trim: true,
      default: '',
    },
    url: {
      type: String,
      trim: true,
      default: '',
    },
    accessedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
)

const heroSchema = new mongoose.Schema(
  {
    name: {
      type: localizedTextSchema,
      required: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    biography: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    summary: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    contributions: {
      type: [contributionSchema],
      default: [],
    },

    historicalPeriod: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    region: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    categories: {
      type: [String],
      default: [],
    },

    birthDate: {
      type: String,
      default: '',
    },

    deathDate: {
      type: String,
      default: '',
    },

    image: {
      url: { type: String, default: '' },
      alt: { type: localizedTextSchema, default: () => ({}) },
    },

    sources: {
      type: [sourceSchema],
      default: [],
    },

    publicationStatus: {
      type: String,
      enum: ['draft', 'pending', 'approved', 'rejected'],
      default: 'draft',
      index: true,
    },
  },
  {
    timestamps: true,
  }
)

heroSchema.index({
  'name.en': 'text',
  'name.om': 'text',
  'summary.en': 'text',
  'summary.om': 'text',
})

const Hero = mongoose.model('Hero', heroSchema)

export default Hero
