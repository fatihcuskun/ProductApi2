using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

using Task2.Core.Interfaces;

namespace Task2.Application.Commands.DeleteProduct;

public class DeleteProductCommandHandler
{
    private readonly IProductRepository _repository;
    private readonly ICacheService _cacheService;
    private const string CacheKey = "products_cache";

    public DeleteProductCommandHandler(IProductRepository repository, ICacheService cacheService)
    {
        _repository = repository;
        _cacheService = cacheService;
    }

    public async Task Handle(DeleteProductCommand command)
    {
        await _repository.DeleteAsync(command.Id);
        await _cacheService.RemoveAsync(CacheKey);
    }
}
