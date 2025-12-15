using Microsoft.AspNetCore.Identity;

namespace EducationPortal.API.Models
{
    public class ApplicationUser : IdentityUser
    {
        // Add custom user properties if needed
        public string? FullName { get; set; }
    }
}
