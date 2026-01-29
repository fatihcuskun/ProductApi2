using Task2.Core.Entities;
using Task2.Core.Interfaces;

namespace Task2.Application.Commands.CreateProduct;

public class CreateProductCommandHandler
{
    private readonly IProductRepository _repository;
    private readonly ICacheService _cacheService; 
    private const string CacheKey = "products_cache"; 

    public CreateProductCommandHandler(IProductRepository repository, ICacheService cacheService)
    {
        _repository = repository;
        _cacheService = cacheService;
    }

    public async Task Handle(CreateProductCommand command)
    {
        var product = new Product
        {
            Name = command.Name,
            Price = command.Price,
            Category = command.Category
        };

        await _repository.AddAsync(product);

        await _cacheService.RemoveAsync(CacheKey);
    }
}