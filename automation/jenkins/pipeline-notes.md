# CampusCare Jenkins Pipeline Notes (macOS Environment)

## Detected Environment
- **Jenkins Version**: `2.580.3` running on `http://localhost:8080`
- **Jenkins Home**: `~/.jenkins`
- **Installed Plugins**: Pipeline (`workflow-aggregator`, `pipeline-model-definition`, `pipeline-graph-view`), `junit`, `credentials`, `credentials-binding`, `git`
- **Java**: OpenJDK `21.0.13.1` (`/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home`)
- **Maven**: `3.10.2` (`/opt/homebrew/bin/mvn`)
- **Node.js**: `v24.9.0` (`/opt/homebrew/bin/node`)
- **JMeter**: `/opt/homebrew/bin/jmeter`
- **Chrome**: `/Applications/Google Chrome.app`

## Key macOS Adjustments
1. **Explicit `PATH` & `JAVA_HOME`**: macOS launchd services do not inherit interactive zsh Homebrew paths by default, so `Jenkinsfile` explicitly sets `JAVA_HOME` and `PATH` to include `/opt/homebrew/opt/openjdk@21/bin` and `/opt/homebrew/bin`.
2. **Local Workspace (`PROJECT_DIR`)**: Because `CampusCare` has no remote GitHub repository configured, the job uses a local Pipeline script pointing to `/Users/atharvagahine/Desktop/CampusCare` rather than a fake remote SCM checkout.
3. **IPv4 Vite Binding (`127.0.0.1:5174`)**: Ensures Cypress 13 connects reliably on macOS where `localhost:5173` binds IPv6 `::1`.
4. **`unset ELECTRON_RUN_AS_NODE`**: Prevents Electron flag conflicts when running Cypress from child shells.
5. **No Secrets in `Jenkinsfile`**: MongoDB URIs, JWT secrets, and credentials remain in local `backend/.env` / Jenkins Credentials, never logged or committed.
