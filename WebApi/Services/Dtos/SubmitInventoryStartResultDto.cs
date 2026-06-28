namespace POS.WebApi.Services.Dtos;

public class SubmitInventoryStartResultDto
{
    public int RecordCount { get; set; }

    public DateOnly StartDate { get; set; }
}
