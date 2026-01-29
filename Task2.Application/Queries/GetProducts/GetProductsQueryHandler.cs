using Task2.Core.Entities;
using Task2.Core.Interfaces;

namespace Task2.Application.Queries.GetProducts;

public class GetProductsQueryHandler
{
    private readonly IProductRepository _repository;
    private readonly ICacheService _cacheService;
    private const string CacheKey = "products_cache";

    public GetProductsQueryHandler(IProductRepository repository, ICacheService cacheService)
    {
        _repository = repository;
        _cacheService = cacheService;
    }

    public async Task<List<Product>> Handle(GetProductsQuery query)
    {
        var cachedProducts = await _cacheService.GetAsync<List<Product>>(CacheKey);

        if (cachedProducts != null)
        {
            return cachedProducts;
        }

        var products = await _repository.GetAllAsync();

        await _cacheService.SetAsync(CacheKey, products, TimeSpan.FromMinutes(10));

        return products;
    }
}