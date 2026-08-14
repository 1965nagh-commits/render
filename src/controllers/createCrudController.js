const asyncHandler = require('../utils/asyncHandler');
const ApiResponse = require('../utils/ApiResponse');

/**
 * Builds the standard list/get/create/update/delete handlers for a resource
 * service. Keeps the eight near-identical CRUD controllers from duplicating
 * the same req/res plumbing.
 */
function createCrudController(service, resourceName, { listHandler } = {}) {
  const list = asyncHandler(async (req, res) => {
    const items = listHandler ? await listHandler(req) : await service.list(req.user.id);
    ApiResponse.ok(res, items, `${resourceName} list`);
  });

  const getOne = asyncHandler(async (req, res) => {
    const item = await service.getById(req.user.id, req.params.id);
    ApiResponse.ok(res, item, resourceName);
  });

  const create = asyncHandler(async (req, res) => {
    const item = await service.create(req.user.id, req.body);
    ApiResponse.created(res, item, `${resourceName} created`);
  });

  const update = asyncHandler(async (req, res) => {
    const item = await service.update(req.user.id, req.params.id, req.body);
    ApiResponse.ok(res, item, `${resourceName} updated`);
  });

  const remove = asyncHandler(async (req, res) => {
    await service.remove(req.user.id, req.params.id);
    ApiResponse.noContent(res, `${resourceName} deleted`);
  });

  return { list, getOne, create, update, remove };
}

module.exports = createCrudController;
