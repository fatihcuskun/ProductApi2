using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using Task2.Core.Entities;
using Task2.Core.Interfaces;

namespace Task2.Application.Commands.UpdateProduct;

public class UpdateProductCommandHandler
{
    private readonly IProductRepository _repository;
    private readonly ICacheService _cacheService;
    private const string CacheKey = "products_cache";

    public UpdateProductCommandHandler(IProductRepository repository, ICacheService cacheService)
    {
        _repository = repository;
        _cacheService = cacheService;
    }

    public async Task<bool> Handle(UpdateProductCommand command)
    {
        var existing = await _repository.GetByIdAsync(command.Id);
        if (existing == null)
            return false;

        existing.Name = command.Name;
        existing.Price = command.Price;
        existing.Category = command.Category;

        await _repository.UpdateAsync(existing);

        await _cacheService.RemoveAsync(CacheKey);

        return true;
    }
}
