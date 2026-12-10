package tests;

import base.BaseTest;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.testng.Assert;
import org.testng.annotations.Test;
import utils.TestConfig;

public class SubmitComplaintTest extends BaseTest {

    @Test(description = "Verify a student can submit a new complaint and see it in My Complaints")
    public void testSubmitComplaintAndVerifyInList() {
        loginAsStudent();

        driver.get(TestConfig.baseUrl() + "/student/submit");

        String uniqueTitle = "Selenium Lab Projector Issue " + System.currentTimeMillis();
        String description = "Automated STQA verification: projector in Lab 4 flickers continuously during lectures.";

        typeInto("complaint-title", uniqueTitle);
        new Select(waitForVisible("complaint-category")).selectByVisibleText("IT & Technical Support");
        typeInto("complaint-description", description);
        clickTestId("complaint-submit");

        WebElement successBadge = waitForVisible("submit-success");
        Assert.assertTrue(successBadge.isDisplayed(),
                "Expected submission success state with generated ticket ID");

        driver.get(TestConfig.baseUrl() + "/student/complaints");
        wait.until(ExpectedConditions.urlContains("/student/complaints"));

        typeInto("search-complaints", uniqueTitle);
        WebElement list = waitForVisible("complaints-list");
        Assert.assertTrue(list.getText().contains(uniqueTitle),
                "Expected newly submitted complaint to appear in My Complaints");
    }
}
