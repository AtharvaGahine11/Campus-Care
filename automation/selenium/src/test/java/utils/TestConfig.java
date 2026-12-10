package utils;

/**
 * Centralized configuration for Selenium tests.
 * Reads overrides from JVM system properties (-D...) or environment variables,
 * falling back to local development defaults.
 */
public final class TestConfig {

    private TestConfig() {}

    private static String get(String propKey, String envKey, String defaultValue) {
        String prop = System.getProperty(propKey);
        if (prop != null && !prop.isBlank()) {
            return prop.trim();
        }
        String env = System.getenv(envKey);
        if (env != null && !env.isBlank()) {
            return env.trim();
        }
        return defaultValue;
    }

    public static String baseUrl() {
        String url = get("baseUrl", "CAMPUSCARE_BASE_URL", "http://localhost:5173");
        return url.endsWith("/") ? url.substring(0, url.length() - 1) : url;
    }

    public static String studentEmail() {
        return get("studentEmail", "CAMPUSCARE_STUDENT_EMAIL", "student@campuscare.edu");
    }

    public static String studentPassword() {
        return get("studentPassword", "CAMPUSCARE_STUDENT_PASSWORD", "Student@123");
    }

    public static String adminEmail() {
        return get("adminEmail", "CAMPUSCARE_ADMIN_EMAIL", "admin@campuscare.edu");
    }

    public static String adminPassword() {
        return get("adminPassword", "CAMPUSCARE_ADMIN_PASSWORD", "Admin@123");
    }

    public static boolean isHeadless() {
        return Boolean.parseBoolean(get("headless", "CAMPUSCARE_HEADLESS", "true"));
    }

    public static int timeoutSeconds() {
        return Integer.parseInt(get("timeoutSeconds", "CAMPUSCARE_TIMEOUT_SECONDS", "15"));
    }
}
