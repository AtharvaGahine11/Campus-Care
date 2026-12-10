package base;

import org.openqa.selenium.By;
import org.openqa.selenium.OutputType;
import org.openqa.selenium.TakesScreenshot;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.testng.ITestResult;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import utils.TestConfig;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public abstract class BaseTest {

    protected WebDriver driver;
    protected WebDriverWait wait;

    @BeforeMethod(alwaysRun = true)
    public void setUp() {
        ChromeOptions options = new ChromeOptions();
        if (TestConfig.isHeadless()) {
            options.addArguments("--headless=new");
        }
        options.addArguments("--window-size=1440,900");
        options.addArguments("--no-sandbox");
        options.addArguments("--disable-dev-shm-usage");

        driver = new ChromeDriver(options);
        wait = new WebDriverWait(driver, Duration.ofSeconds(TestConfig.timeoutSeconds()));
        driver.get(TestConfig.baseUrl());
        ((org.openqa.selenium.JavascriptExecutor) driver)
                .executeScript("window.sessionStorage.setItem('campuscare_intro_seen', '1');");
        if (!driver.findElements(byTestId("intro-skip")).isEmpty()) {
            try {
                driver.findElement(byTestId("intro-skip")).click();
            } catch (Exception ignored) {
                // Intro may already be fading out
            }
            wait.until(ExpectedConditions.invisibilityOfElementLocated(
                    By.cssSelector("[aria-label='Welcome to CampusCare']")));
        }
    }

    @AfterMethod(alwaysRun = true)
    public void tearDown(ITestResult result) {
        if (driver != null) {
            if (result.getStatus() == ITestResult.FAILURE) {
                captureScreenshot(result.getMethod().getMethodName());
            }
            driver.quit();
        }
    }

    protected By byTestId(String testId) {
        return By.cssSelector("[data-testid='" + testId + "']");
    }

    protected WebElement waitForVisible(String testId) {
        return wait.until(ExpectedConditions.visibilityOfElementLocated(byTestId(testId)));
    }

    protected WebElement waitForClickable(String testId) {
        return wait.until(ExpectedConditions.elementToBeClickable(byTestId(testId)));
    }

    protected void clickTestId(String testId) {
        WebElement el = waitForClickable(testId);
        ((org.openqa.selenium.JavascriptExecutor) driver)
                .executeScript("arguments[0].scrollIntoView({block: 'center'}); arguments[0].click();", el);
    }

    protected void typeInto(String testId, String text) {
        WebElement el = waitForClickable(testId);
        org.openqa.selenium.JavascriptExecutor js = (org.openqa.selenium.JavascriptExecutor) driver;
        js.executeScript("arguments[0].scrollIntoView({block: 'center'});", el);
        el.click();
        el.clear();
        el.sendKeys(text);
        if (text != null && !text.isEmpty() && !text.equals(el.getAttribute("value"))) {
            new org.openqa.selenium.interactions.Actions(driver)
                    .moveToElement(el)
                    .click()
                    .sendKeys(org.openqa.selenium.Keys.chord(org.openqa.selenium.Keys.COMMAND, "a"))
                    .sendKeys(text)
                    .perform();
        }
        if (text != null && !text.isEmpty() && !text.equals(el.getAttribute("value"))) {
            js.executeScript(
                    "const el = arguments[0], val = arguments[1];"
                    + "const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;"
                    + "const setter = Object.getOwnPropertyDescriptor(proto, 'value').set;"
                    + "setter.call(el, val);"
                    + "el.dispatchEvent(new Event('input', { bubbles: true }));"
                    + "el.dispatchEvent(new Event('change', { bubbles: true }));",
                    el,
                    text
            );
        }
    }

    protected void loginAsStudent() {
        driver.get(TestConfig.baseUrl() + "/login");
        typeInto("login-email", TestConfig.studentEmail());
        typeInto("login-password", TestConfig.studentPassword());
        clickTestId("login-submit");
        wait.until(ExpectedConditions.urlContains("/student/dashboard"));
        waitForVisible("welcome-message");
    }

    protected void loginAsAdmin() {
        driver.get(TestConfig.baseUrl() + "/admin/login");
        typeInto("admin-email", TestConfig.adminEmail());
        typeInto("admin-password", TestConfig.adminPassword());
        clickTestId("admin-login-button");
        wait.until(ExpectedConditions.urlContains("/admin/dashboard"));
        waitForVisible("admin-stat-total");
    }

    private void captureScreenshot(String testName) {
        try {
            byte[] bytes = ((TakesScreenshot) driver).getScreenshotAs(OutputType.BYTES);
            Path dir = Paths.get("target", "screenshots");
            Files.createDirectories(dir);
            String stamp = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyyMMdd_HHmmss"));
            Path target = dir.resolve(testName + "_" + stamp + ".png");
            Files.write(target, bytes);
        } catch (IOException ignored) {
            // Avoid masking the original test failure
        }
    }
}
