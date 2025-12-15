using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace EducationPortal.API.Models
{
    public class Teacher
    {
        public int Id { get; set; }
        
        [Required]
        public string UserId { get; set; } = string.Empty;
        
        [ForeignKey("UserId")]
        public ApplicationUser? User { get; set; }
        
        public string Specialization { get; set; } = string.Empty;
    }

    public class Student
    {
        public int Id { get; set; }
        
        [Required]
        public string UserId { get; set; } = string.Empty;
        
        [ForeignKey("UserId")]
        public ApplicationUser? User { get; set; }
        
        public DateTime EnrollmentDate { get; set; }
    }

    public class Education
    {
        public int Id { get; set; }
        
        [Required]
        public string Name { get; set; } = string.Empty;
        
        [Required]
        public string Level { get; set; } = string.Empty;
    }

    public class Subject
    {
        public int Id { get; set; }
        
        [Required]
        public string Name { get; set; } = string.Empty;
        
        public int EducationId { get; set; }
        public Education? Education { get; set; }
    }

    public class Exam
    {
        public int Id { get; set; }
        
        [Required]
        public string Name { get; set; } = string.Empty;

        public int SubjectId { get; set; }
        public Subject? Subject { get; set; }
        
        public DateTime Date { get; set; }
        
        public int MaxScore { get; set; }
    }

    public class Lesson
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public DateTime StartTime { get; set; }

        public DateTime EndTime { get; set; }

        public int SubjectId { get; set; }
        public Subject? Subject { get; set; }

        public int? TeacherId { get; set; }
        public Teacher? Teacher { get; set; }
    }
}
