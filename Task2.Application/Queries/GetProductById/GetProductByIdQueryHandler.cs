using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Task2.Core.Entities;
using Task2.Core.Interfaces;

namespace Task2.Application.Queries.GetProductById;

public class GetProductByIdQueryHandler
{
    private readonly IProductRepository _repository;

    public GetProductByIdQueryHandler(IProductRepository repository)
    {
        _repository = repository;
    }

    public async Task<Product?> Handle(GetProductByIdQuery query)
    {
        return await _repository.GetByIdAsync(query.Id);
    }
}
