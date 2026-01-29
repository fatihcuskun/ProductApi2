using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Task2.Application.Commands.CreateProduct;
using Task2.Application.Commands.UpdateProduct;
using Task2.Application.Commands.DeleteProduct;
using Task2.Application.Queries.GetProducts;
using Task2.Application.Queries.GetProductById;

namespace Task2.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly CreateProductCommandHandler _createHandler;
    private readonly UpdateProductCommandHandler _updateHandler;
    private readonly DeleteProductCommandHandler _deleteHandler;

    private readonly GetProductsQueryHandler _getHandler;
    private readonly GetProductByIdQueryHandler _getByIdHandler;

    public ProductsController(
        CreateProductCommandHandler createHandler,
        UpdateProductCommandHandler updateHandler,
        DeleteProductCommandHandler deleteHandler,
        GetProductsQueryHandler getHandler,
        GetProductByIdQueryHandler getByIdHandler)
    {
        _createHandler = createHandler;
        _updateHandler = updateHandler;
        _deleteHandler = deleteHandler;
        _getHandler = getHandler;
        _getByIdHandler = getByIdHandler;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var query = new GetProductsQuery();
        var result = await _getHandler.Handle(query);
        return Ok(result);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var query = new GetProductByIdQuery(id);
        var result = await _getByIdHandler.Handle(query);

        if (result == null)
            return NotFound();

        return Ok(result);
    }

    [HttpPost]
    //[Authorize]
    public async Task<IActionResult> Create([FromBody] CreateProductCommand command)
    {
        await _createHandler.Handle(command);
        return Created("", new { message = "Ürün başarıyla eklendi." });
    }

    [HttpPut("{id}")]
    //[Authorize]
    public async Task<IActionResult> Update(Guid id, [FromBody] UpdateProductCommand command)
    {
        command.Id = id;

        var ok = await _updateHandler.Handle(command);
        if (!ok)
            return NotFound();

        return Ok(new { message = "Ürün başarıyla güncellendi ve cache temizlendi." });
    }

    [HttpDelete("{id}")]
    //[Authorize]
    public async Task<IActionResult> Delete(Guid id)
    {
        await _deleteHandler.Handle(new DeleteProductCommand(id));
        return Ok(new { message = "Ürün başarıyla silindi ve cache temizlendi." });
    }
}
