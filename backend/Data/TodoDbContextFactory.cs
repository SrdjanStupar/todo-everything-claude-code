using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace TodoApi.Data;

public class TodoDbContextFactory : IDesignTimeDbContextFactory<TodoDbContext>
{
    public TodoDbContext CreateDbContext(string[] args)
    {
        var options = new DbContextOptionsBuilder<TodoDbContext>()
            .UseMySql(
                "Server=localhost;Port=3306;Database=tododb;User=root;Password=root;",
                new MySqlServerVersion(new Version(8, 0, 0))
            )
            .Options;

        return new TodoDbContext(options);
    }
}
