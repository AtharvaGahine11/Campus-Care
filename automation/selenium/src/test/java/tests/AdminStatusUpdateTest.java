package tests;

import base.BaseTest;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.Select;
import org.testng.Assert;
import org.testng.annotations.Test;
import utils.TestConfig;

public class AdminStatusUpdateTest extends BaseTest {

    @Test(description = "Verify admin can update a complaint status to In Progress and change persists after refresh")
    public void testAdminUpdatesComplaintStatusAndPersists() {
        // 1. Deterministically create a fresh complaint as a student first
        loginAsStudent();
        driver.get(TestConfig.baseUrl() + "/student/submit");

        String uniqueTitle = "Admin Status Update Target " + System.currentTimeMillis();
        typeInto("complaint-title", uniqueTitle);
        new Select(waitForVisible("complaint-category")).selectByVisibleText("Hostel");
        typeInto("complaint-description",
                "Deterministic complaint created by Selenium AdminStatusUpdateTest for status update verification."
        );
        clickTestId("complaint-submit");
        waitForVisible("submit-success");

        // Clear session and log in as Admin
        driver.manage().deleteAllCookies();
        driver.get(TestConfig.baseUrl() + "/admin/login");
        ((org.openqa.selenium.JavascriptExecutor) driver).executeScript("window.localStorage.clear();");

        loginAsAdmin();

        driver.get(TestConfig.baseUrl() + "/admin/complaints");
        wait.until(ExpectedConditions.urlContains("/admin/complaints"));

        typeInto("admin-search-complaints", uniqueTitle);
        WebElement row = waitForVisible("complaint-row");
        Assert.assertTrue(row.getText().contains(uniqueTitle),
                "Expected deterministic complaint to be listed in admin table");

        row.findElement(By.tagName("button")).click();

        Select statusSelect = new Select(waitForVisible("admin-status-update"));
        statusSelect.selectByVisibleText("In Progress");
        clickTestId("admin-save-btn");

        WebElement updateSuccess = waitForVisible("admin-update-success");
        Assert.assertTrue(updateSuccess.getText().contains("In Progress"),
                "Expected update confirmation banner to mention In Progress");

        // Refresh and verify persistence from backend
        driver.navigate().refresh();
        typeInto("admin-search-complaints", uniqueTitle);
        WebElement refreshedRow = waitForVisible("complaint-row");
        Assert.assertTrue(refreshedRow.getText().toUpperCase().contains("IN PROGRESS"),
                "Expected status In Progress to persist after page refresh");
    }
}
