namespace POS.WebApi.Services.Dtos;

public class InventoryListDto
{
    public int Id { get; set; }

    public int InventoryItemId { get; set; }

    public required string Name { get; set; }

    public int QtyStart { get; set; }

    public int QtyEnd { get; set; }

    public DateTime Date { get; set; }

    public DateTime DateCreated { get; set; }

    public DateTime DateModified { get; set; }
}
