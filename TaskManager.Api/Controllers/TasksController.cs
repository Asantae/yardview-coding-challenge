using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManager.Api.Data;
using TaskManager.Api.Models;

namespace TaskManager.Api.Controllers;

[ApiController]
[Route("tasks")]
public class TasksController : ControllerBase
{
    private readonly AppDbContext _db;

    public TasksController(AppDbContext db) => _db = db;

    // GET /tasks?status=todo
    [HttpGet]
    public async Task<IActionResult> GetAll([FromQuery] string? status)
    {
        IQueryable<TaskItem> query = _db.Tasks;

        if (!string.IsNullOrWhiteSpace(status))
        {
            if (!Enum.TryParse<TaskItemStatus>(status, ignoreCase: true, out var parsed))
                return BadRequest(new { error = $"Invalid status '{status}'. Valid values: todo, in_progress, done." });

            query = query.Where(t => t.Status == parsed);
        }

        var tasks = await query.OrderBy(t => t.CreatedAt).ToListAsync();
        return Ok(tasks);
    }

    // GET /tasks/5
    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task is null)
            return NotFound(new { error = $"Task {id} not found." });

        return Ok(task);
    }

    // POST /tasks
    [HttpPost]
    public async Task<IActionResult> Create(CreateTaskRequest request)
    {
        if (string.IsNullOrWhiteSpace(request.Title))
            return BadRequest(new { error = "Title is required." });

        var task = new TaskItem
        {
            Title = request.Title.Trim(),
            Description = request.Description,
            Status = request.Status ?? TaskItemStatus.todo,
            CreatedAt = DateTime.UtcNow,
            DueDate = request.DueDate
        };

        _db.Tasks.Add(task);
        await _db.SaveChangesAsync();

        return CreatedAtAction(nameof(GetById), new { id = task.Id }, task);
    }

    // PUT /tasks/5
    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdateTaskRequest request)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task is null)
            return NotFound(new { error = $"Task {id} not found." });

        // Only fields present in the request are touched. A title that is sent
        // but blank is a client error; a title left out is simply unchanged.
        if (request.Title is not null)
        {
            if (string.IsNullOrWhiteSpace(request.Title))
                return BadRequest(new { error = "Title cannot be empty." });

            task.Title = request.Title.Trim();
        }

        if (request.Description is not null)
            task.Description = request.Description;

        if (request.Status is not null)
            task.Status = request.Status.Value;

        if (request.DueDate is not null)
            task.DueDate = request.DueDate;

        await _db.SaveChangesAsync();
        return Ok(task);
    }

    // DELETE /tasks/5
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var task = await _db.Tasks.FindAsync(id);
        if (task is null)
            return NotFound(new { error = $"Task {id} not found." });

        _db.Tasks.Remove(task);
        await _db.SaveChangesAsync();
        return NoContent();
    }
}

public record CreateTaskRequest(string? Title, string? Description, TaskItemStatus? Status, DateTime? DueDate);

public record UpdateTaskRequest(string? Title, string? Description, TaskItemStatus? Status, DateTime? DueDate);
