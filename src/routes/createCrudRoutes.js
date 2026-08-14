const { Router } = require('express');
const validateRequest = require('../middleware/validateRequest');

/**
 * Wires up the standard `GET /`, `GET /:id`, `POST /`, `PUT /:id`,
 * `DELETE /:id` routes for a resource controller, applying the matching
 * validator chain to each. Every route created here still passes through
 * the `authenticate` middleware mounted by the parent router.
 */
function createCrudRoutes(controller, validators, { listValidators = [] } = {}) {
  const router = Router();

  router.get('/', listValidators, validateRequest, controller.list);
  router.get('/:id', validators.idParam, validateRequest, controller.getOne);
  router.post('/', validators.create, validateRequest, controller.create);
  router.put('/:id', validators.update, validateRequest, controller.update);
  router.delete('/:id', validators.idParam, validateRequest, controller.remove);

  return router;
}

module.exports = createCrudRoutes;
