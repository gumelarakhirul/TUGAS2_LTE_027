using Microsoft.AspNetCore.Mvc;

namespace YourProject.Controllers
{
    public class KategoriController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
