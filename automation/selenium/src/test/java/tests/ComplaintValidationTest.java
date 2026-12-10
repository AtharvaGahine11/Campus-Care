package tests;

import base.BaseTest;
import org.openqa.selenium.JavascriptExecutor;
import org.openqa.selenium.WebElement;
import org.testng.Assert;
import org.testng.annotations.Test;
import utils.TestConfig;

public class ComplaintValidationTest extends BaseTest {

    @Test(description = "Verify submitting an empty complaint form is blocked and shows validation state")
    public void testComplaintFormValidationPreventsEmptySubmit() {
        loginAsStudent();

        driver.get(TestConfig.baseUrl() + "/student/submit");

        WebElement submitBtn = waitForClickable("complaint-submit");
        ((JavascriptExecutor) driver).executeScript("arguments[0].scrollIntoView({block: 'center'});", submitBtn);
        submitBtn.click();

        WebElement titleInput = waitForVisible("complaint-title");
        Boolean titleValid = (Boolean) ((JavascriptExecutor) driver)
                .executeScript("return arguments[0].validity.valid;", titleInput);
        String validationMessage = titleInput.getAttribute("validationMessage");

        boolean hasNativeValidation = Boolean.FALSE.equals(titleValid)
                && validationMessage != null
                && !validationMessage.isBlank();
        boolean hasCustomErrors = !driver.findElements(byTestId("error-title")).isEmpty();

        Assert.assertTrue(hasNativeValidation || hasCustomErrors,
                "Expected required-field validation to block empty complaint submission");
        Assert.assertTrue(driver.getCurrentUrl().contains("/student/submit"),
                "Expected URL to remain on /student/submit when validation fails");
    }
}
