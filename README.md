# Agenda — CodeMash 2027 demo app

A small conference agenda app that shows the glow-up from React Native core components to [Expo UI](https://docs.expo.dev/versions/latest/sdk/ui/).

- `main`: built with React Native core components (`View`, `Text`, `Pressable`, `SectionList`, `Switch`, `TextInput`, `Modal`, `Alert`).
- `expo-ui`: the same app built with `@expo/ui` — SwiftUI on iOS and Jetpack Compose on Android.

Compare the branches: `git diff main expo-ui`

## Run it

```sh
bun install
bunx expo start
```

To review a branch on a simulator without a dev server, build it with the `simulator` profile:

```sh
eas build --profile simulator --platform ios
eas build --profile simulator --platform android
```

## Workflows

These [EAS Workflows](https://docs.expo.dev/eas/workflows/introduction/) come from [expo-demo-harness](https://github.com/keith-kurak/expo-demo-harness). They run on iOS. Both branches have them.

| Workflow | Start it | Result |
| --- | --- | --- |
| [PR e2e smoke](.eas/workflows/e2e-pr.yml) | Push to a PR into `main` or `expo-ui` | Replays the [e2e suite](e2e/tests) on an Expo Simulator with zero model calls |
| [PR verify](.eas/workflows/pr-verify.yml) | Add the `agent-verify` label, or comment `/verify` on a PR | Agents test the change on an iPhone and an iPhone Duo, then post verdicts and screenshots |
| [Expo Explore](.eas/workflows/explore.yml) | Comment `/explore` on a PR | Before and after screenshots of the changed screens, with an AI review |
| [Issue to PR](.eas/workflows/issue-to-pr.yml) | Comment `/agent` on an issue | An agent makes the change and opens a PR into `main` with the `agent-verify` label |

Only the owner, members, and collaborators of the repository can start a workflow with a comment. The issue comment trigger always uses the workflow file on `main`.

Setup:

- Connect the Expo project to this GitHub repository.
- The account needs Expo Simulators access and a Claude Code connection for Agent Sessions.
- The `preview` environment needs a `GITHUB_TOKEN` that can write contents, issues, and pull requests in this repository.
- The `explore` environment must have no secret variables.

### Record the e2e agent step again

`e2e/.e2e/cache` holds the recorded agent step. Each branch has its own recording, because the controls are different. When a UI change makes the smoke fail with `REPLAY_STALE`, record the step again and commit the cache:

```sh
npm --prefix e2e ci
E2E_IOS_BUILD_ID=<simulator build id> npm --prefix e2e run test:eas
```
