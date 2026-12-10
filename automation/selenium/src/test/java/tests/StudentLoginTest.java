package tests;

import base.BaseTest;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.testng.Assert;
import org.testng.annotations.Test;
import utils.TestConfig;

public class StudentLoginTest extends BaseTest {

    @Test(description = "Verify a student can log in with valid credentials and reach the student dashboard")
    public void testSuccessfulStudentLogin() {
        driver.get(TestConfig.baseUrl() + "/login");

        waitForVisible("login-email").sendKeys(TestConfig.studentEmail());
        waitForVisible("login-password").sendKeys(TestConfig.studentPassword());
        waitForClickable("login-submit").click();

        wait.until(ExpectedConditions.urlContains("/student/dashboard"));
        WebElement welcomeHeading = waitForVisible("welcome-message");

        Assert.assertTrue(driver.getCurrentUrl().contains("/student/dashboard"),
                "Expected URL to contain /student/dashboard after valid student login");
        Assert.assertTrue(welcomeHeading.isDisplayed(),
                "Expected welcome banner to be visible on student dashboard");
    }
}
