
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

const submissionSchema = new mongoose.Schema(
  {
    contributor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    heroName: {
      type: localizedTextSchema,
      required: true,
    },

    biography: {
      type: localizedTextSchema,
      required: true,
    },

    summary: {
      type: localizedTextSchema,
      required: true,
    },

    historicalPeriod: localizedTextSchema,

    region: localizedTextSchema,

    categories: {
      type: [String],
      default: [],
    },

    sources: {
      type: [sourceSchema],
      validate: {
        validator: (sources) => sources.length > 0,
        message: 'At least one historical source is required.',
      },
    },

    additionalNotes: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
    },

    reviewStatus: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },

    reviewNotes: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },

    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
)

const Submission = mongoose.model('Submission', submissionSchema)

export default Submission
