/**
 * `_id` -> `id` (string), `__v` dropped, plus any caller-specified fields
 * hidden from the JSON response. Dates serialize to ISO strings via Date's
 * own `toJSON`, matching what the Flutter models' generated `fromJson`
 * expects, so no manual date formatting is needed here.
 */
function buildSchemaOptions(hiddenFields = []) {
  return {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        for (const field of hiddenFields) {
          delete ret[field];
        }
        return ret;
      },
    },
  };
}

const baseSchemaOptions = buildSchemaOptions();

module.exports = { baseSchemaOptions, buildSchemaOptions };
