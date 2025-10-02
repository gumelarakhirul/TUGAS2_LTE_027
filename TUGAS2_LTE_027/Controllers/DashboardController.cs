using Microsoft.AspNetCore.Mvc;

namespace YourProject.Controllers
{
    public class DashboardController : Controller
    {
        public IActionResult Index()
        {
            // ✅ kalau belum login, redirect ke login
            if (string.IsNullOrEmpty(HttpContext.Session.GetString("User")))
            {
                return RedirectToAction("Index", "Account");
            }

            return View();
        }
    }
}
