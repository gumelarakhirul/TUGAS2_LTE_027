using Microsoft.AspNetCore.Mvc;

public class AccountController : Controller
{
    public IActionResult Index()
    {
        return View(); // otomatis cari Views/Account/Index.cshtml
    }

    [HttpPost]
    public IActionResult Index(string username, string password)
    {
        if (username == "admin" && password == "123")
        {
            HttpContext.Session.SetString("User", username);
            return RedirectToAction("Index", "Dashboard");
        }

        ViewBag.Error = "Username atau Password salah!";
        return View();
    }

    public IActionResult Logout()
    {
        HttpContext.Session.Clear();
        return RedirectToAction("Index", "Account");
    }
}
