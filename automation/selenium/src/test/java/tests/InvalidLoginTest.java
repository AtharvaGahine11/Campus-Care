package tests;

import base.BaseTest;
import org.openqa.selenium.WebElement;
import org.testng.Assert;
import org.testng.annotations.Test;
import utils.TestConfig;

public class InvalidLoginTest extends BaseTest {

    @Test(description = "Verify invalid credentials are rejected and display a visible error message")
    public void testInvalidStudentLogin() {
        driver.get(TestConfig.baseUrl() + "/login");

        typeInto("login-email", "student@campuscare.edu");
        typeInto("login-password", "WrongPassword!999");
        waitForClickable("login-submit").click();

        WebElement errorBanner = waitForVisible("login-error");
        Assert.assertTrue(errorBanner.isDisplayed(),
                "Expected server error alert to be displayed on invalid login");
        Assert.assertFalse(errorBanner.getText().isBlank(),
                "Expected error alert to contain a descriptive message");
        Assert.assertTrue(driver.getCurrentUrl().contains("/login"),
                "Expected user to remain on /login after failed authentication");
    }
}
