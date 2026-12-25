# Krillion Auto Answer

> [!IMPORTANT]
> I do not condone using this extension to give you a competetive advantage.

This project was vibecoded with ChatGPT. Feel free to fork this repo and make your own versions. Everything below this line is written with Ai. Please direct any questions, queries, suggestions or concerns to: joined2late@gmail.com

**[Download v1 for Edge and Chrome](https://github.com/joined2late/Krillion-Auto-Answer/releases/download/v1/Krillion-Auto-Answer-v1.zip)** · [Release notes](https://github.com/joined2late/Krillion-Auto-Answer/releases/tag/v1) · [Open Krillion](https://krillion.io/)

Krillion Auto Answer is an unofficial browser extension for practising **Daily Dive**, **Unlimited Dive** and **Puffer Party**. It reads the visible category, asks your chosen AI provider for answers and fills the game’s answer box when it detects your turn. You can review a suggestion, swap it for another or let the extension submit it.

For example, suppose the category is *Name a fish*. A batch might include **salmon**, **wrasse**, **tuna** and **gurnard**. If someone has already used salmon, the extension tries to skip it. If you prefer a different suggestion, press **Next answer**. You can request another batch while keeping the current suggestion.



## Find what you need

| I want to… | Go to |
| --- | --- |
| Install the extension for the first time | [Installation](#installation) |
| Understand API keys and costs | [Before you create a key](#before-you-create-a-key) |
| Get a key from a provider | [OpenAI](#openai) · [Anthropic Claude](#anthropic-claude) · [Google Gemini](#google-gemini) |
| Connect a key and confirm it works | [Connect and test](#connect-and-test) |
| Play a round or fix a missed prompt | [Game modes](#game-modes) · [Manual prompt selection](#manual-prompt-selection) |
| Learn the controls | [Panel guide](#panel-guide) · [Keyboard shortcuts](#keyboard-shortcuts) |
| Understand requests and retries | [Answer batches](#answer-batches) · [Timeouts and retries](#timeouts-and-retries) |
| Fix a problem | [Troubleshooting](#troubleshooting) |
| Check permissions and data use | [Privacy and permissions](#privacy-and-permissions) |
| Update, remove or inspect the extension | [Maintenance](#maintenance) · [Developer notes](#developer-notes) |

## Installation

You need a desktop browser that supports unpacked Manifest V3 extensions, an internet connection and an eligible account with **one** supported API provider. The packaged extension runs directly from its folder. There is no Node.js installation, terminal command or build step.

### 1. Download and extract

1. Open the [v1 release](https://github.com/joined2late/Krillion-Auto-Answer/releases/tag/v1).
2. Under **Assets**, select **Krillion-Auto-Answer-v1.zip**. GitHub also offers automatic source archives. The named ZIP is the simplest option.
3. On Windows, right-click the ZIP, choose **Extract All** and select a permanent location such as a folder named `Krillion-Auto-Answer` in Documents.
4. Open the extracted folder. You should see `manifest.json` next to `pick.js`, `worker.js`, `settings.html`, `settings.js` and `README.md`.

Keep that folder in place while you use the extension. If you chose a source archive, you may have to open one extra folder to find the manifest.

### 2. Load it in your browser

| Step | Microsoft Edge | Google Chrome |
| --- | --- | --- |
| Open the extensions page | Enter `edge://extensions` in the address bar | Enter `chrome://extensions` in the address bar |
| Show developer controls | Turn on **Developer mode** | Turn on **Developer mode** |
| Install | Choose **Load unpacked** | Choose **Load unpacked** |
| Select a folder | Choose the folder containing `manifest.json` | Choose the folder containing `manifest.json` |

If a school or workplace manages your browser and blocks developer mode, ask the administrator whether local extensions are permitted.

### 3. Check the installation

1. Confirm **Krillion Auto Answer** appears in the extensions list and is enabled. The GitHub release is named **v1** and the browser version is **1.0.0**.
2. Disable any older **Deep Pick** copy. Two copies can fill the same field and make separate API requests.
3. Open [krillion.io](https://krillion.io/) or refresh an existing tab. Look for the panel in the bottom-right corner on a fresh installation.
4. If you see only the title bar, press **Alt + M**. If the panel covers a game control, drag it by the title bar.

## Before you create a key

An API key lets the extension send requests to a provider using your account. Treat it like a password. The model runs on the provider’s servers. The extension uses your browser to read the game, manage suggestions and send requests.

**You only need one key.** Choose a provider whose account, payment rules and age requirements you meet. An existing chat subscription does not establish API access. Check your API dashboard for available credit, model access and spending controls before playing.

| Provider | Model requested by v1 | Key page | Official guide |
| --- | --- | --- | --- |
| OpenAI | `gpt-5.4-mini` | [OpenAI API keys](https://platform.openai.com/api-keys) | [Projects and permissions](https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform) |
| Anthropic | `claude-haiku-4-5` | [Claude Console](https://platform.claude.com/keys/api-keys) | [Create a Claude API key](https://platform.claude.com/docs/en/get-api-key) |
| Google | `gemini-3.1-flash-lite` | [Google AI Studio](https://aistudio.google.com/apikey) | [Gemini API keys](https://ai.google.dev/gemini-api/docs/api-key) |

Each selection uses the model listed above. The extension does not switch providers automatically if a request fails. Model availability and pricing can change.

### OpenAI

1. Sign in to the [OpenAI API platform](https://platform.openai.com/). If you belong to more than one organisation, check which organisation and project are selected. Usage belongs to that project.
2. Open [API keys](https://platform.openai.com/api-keys) and choose **Create new secret key**. Give it a recognisable name such as `Krillion practice`.
3. Select the project you intend to use. If you choose restricted permissions, allow the project to make requests to the Responses API with the configured model.
4. Create the key and copy the secret while it is visible. Save it in a password manager if you plan to reuse it after restarting your browser.
5. Check [billing](https://platform.openai.com/settings/organization/billing/overview) and [usage](https://platform.openai.com/usage). ChatGPT and API billing are separate.
6. In the extension, select **OpenAI · GPT-5.4 mini** and follow [Connect and test](#connect-and-test).

### Anthropic Claude

1. Sign in to the [Claude Console](https://platform.claude.com/). Check that your organisation has API access and you can create developer keys.
2. Open [API keys](https://platform.claude.com/keys/api-keys) and choose **Create key**. If asked where you will connect the key, choose **Somewhere else**.
3. Name the key and choose an appropriate expiry. Use a key scoped to the intended **workspace**. Version 1 does not send a separate workspace ID for organisation-wide keys.
4. Copy the newly created secret and store it securely. Check your workspace has credit and access to Claude Haiku 4.5. A Claude chat subscription does not provide API credit.
5. In **API settings**, choose **Anthropic · Claude Haiku 4.5**. Paste the API key itself, without quotation marks, a header name or a `Bearer` prefix.
6. Follow [Connect and test](#connect-and-test). If the link in the installed popup has moved, use the [current key page](https://platform.claude.com/keys/api-keys).

### Google Gemini

Google’s [Gemini API terms](https://ai.google.dev/gemini-api/terms) require users to be **18 or older**. Check eligibility and the data terms for your chosen tier before creating a key.

1. Open [Google AI Studio](https://aistudio.google.com/apikey) with an eligible Google account.
2. Choose **Create API key**. Select a Google Cloud project you control or create a dedicated project. If an existing project is missing, check the account and project import options in AI Studio.
3. Confirm which project owns the key and whether billing is enabled. Free usage, where available, depends on the project, model and quota.
4. Copy the key. Check that any restrictions allow the Gemini API and that your project can access Gemini 3.1 Flash-Lite.
5. Select **Google · Gemini 3.1 Flash-Lite** in **API settings**, then follow the steps below.

## Connect and test

1. Click **API settings** at the bottom of the game panel. Alternatively, open the extension from your browser’s Extensions menu.
2. Select the matching provider **before** pasting the key. Changing providers clears the visible input.
3. Paste the raw key into **API key** and select **Save and use**. The input clears after saving. This is expected.
4. Return to a solo practice round. Choose **Daily / Unlimited Dive**, set **Batch size** to **3** and leave **Auto answer** off.
5. Wait for the category and answer box to appear. Click **Start** once. Keep the game tab visible.
6. A successful request puts a suggestion in **Current suggestion** and the game field. If three distinct answers arrive and one is in the field, the counter reads **2 ready**.
7. Press **Next answer** to test switching. Press **Stop** to end the test.

**What “Saved” means.** The settings page checks the format locally. It cannot confirm credit, permissions or model access. The first request to the provider performs the real connection test and may incur a charge.

**Switching providers.** Stop the session, open settings and select another provider. If it already has a saved key for this session, leave the field blank and click **Save and use**. Return to the game and start again. Use **Forget key** to remove the selected provider’s saved key.

## Game modes

### Daily Dive and Unlimited Dive

Use **Daily / Unlimited Dive** for either mode. The extension waits for a visible prompt and an editable answer field. A new detected category starts a fresh queue. Suggestions from the previous category are discarded.

The panel counts detected prompts, shown as **Q1/7** through **Q7/7**. When it detects another prompt after seven, it stops. Press **Start** for the next dive. The count comes from what the extension detects on the page. Manually replacing a category or changes in the page wording can put it out of step with the game.

### Puffer Party

Choose **Puffer Party** before pressing **Start**. Start after the category appears. The extension can request answers between turns, so you may see several suggestions ready while the game field stays empty.

- It looks for visible used answers and removes matching suggestions from the queue. Answers hidden by the game may still be suggested.
- It checks for an editable field and turn messages before filling. Spectator states, animations and wording changes can confuse detection.
- If the game reports a rejection while the field is still available, the extension may try another suggestion. After four automatic attempts, use **Next answer** to continue manually.
- The queue can refill in the background. With the default batch of 12, a refill can start when two or fewer remain after an answer is consumed.

If the panel starts filling at the wrong time, press **Alt + Q**. Check the game state before restarting with **Auto answer** off.

## Panel guide

| Control | What it does | When to use it |
| --- | --- | --- |
| **Start** | Checks for a saved key and begins looking for a prompt. | Once the round is visible. |
| **Stop** | Stops processing the round and clears the active queue. It leaves text already filled in the game. | Before switching modes, changing provider or leaving a round. |
| **Game mode** | Changes detection and refill behaviour. Locked while running. | Stop first to change modes. |
| **Batch size** | Sets the maximum suggestions requested per batch, from 1 to 30. | Change it before the next request. Existing suggestions stay available. |
| **Auto answer** | Attempts to submit an extension-filled suggestion on your turn. | Leave off to review and submit manually. |
| **Current suggestion** | Shows the last answer the extension filled for this prompt. | Check spelling and category fit. |
| **Ready count** | Counts unused suggestions, excluding the one in the field. | Decide whether you need a top-up. |
| **Next answer** | Moves past the current suggestion. It can request a new batch if the queue is empty. | You want a different answer now. |
| **Prepare more** | Adds another batch for the same category. | You like the current answer but want more alternatives. |
| **Retry batch** | Appears after a blocked or unsuccessful request. | Try again after checking the error. |
| **Copy** | Copies the panel’s suggestion to the clipboard. | You want to paste the suggestion yourself. Edits made in the game field are separate. |
| **API settings** | Opens provider selection and key management. | Connect, switch or remove a key. |
| **Shortcuts** | Expands keyboard help and **Reset position**. | Recover the default bottom-right placement. |

> [!WARNING]
> Switching **Auto answer** on while an unedited suggestion is already in the field can submit it immediately. **Next answer** can also submit the replacement while the switch is on. A fresh page starts with the switch off. Stopping and restarting on the same page can preserve the switch position.

### Moving and minimising

Drag the title bar to move the panel. Double-click the title bar or use the minus button to minimise it. The plus button restores it. The panel remembers its relative position and adjusts when the window changes size. **Minimising keeps the session running.** Use **Stop** to end it.

### Keyboard shortcuts

| Windows shortcut | Action | Availability |
| --- | --- | --- |
| **Alt + M** | Minimise or expand the panel | Whenever the panel is loaded |
| **Alt + N** | Request the next suggestion | While running with a detected prompt |
| **Alt + Q** | Stop the session | While running |
| **Alt + R** | Use highlighted text as the category | While running, with 3–240 characters selected |

### Manual prompt selection

If the extension reads a heading instead of the category, you can correct it without reloading the whole game.

1. Turn **Auto answer** off. If the game field contains an old suggestion, clear it.
2. Highlight the category text on the page. Include constraints such as *starting with S*. Leave out the countdown, score and player names.
3. With the session running, press **Alt + R**. The selection replaces the detected category and starts a fresh queue.
4. Check that the next suggestion fits. The override clears when the extension detects a different underlying prompt or you stop.

Only select text you are willing to send to the chosen AI provider.

## Answer batches

Each request asks for a mix of **common** and **niche** examples. The worker randomises the order within each pair, with a 60% chance that the niche slot comes first. For an odd batch size, the final slot can be either type. These are instructions to the model. The extension has no access to Krillion’s rarity statistics.

| Starting size | Useful for | Trade-off |
| --- | --- | --- |
| 1–3 | Testing a key or reviewing one Dive prompt | Few spare answers, so repeated skips may trigger more requests. |
| 4–8 | Trying multiple alternatives | A moderate queue with less unused output than a large batch. |
| 9–15 | Longer Party categories | More options between turns. The default for Party is 12. |
| 16–30 | Broad categories with many possible answers | More output to generate and potentially more unused suggestions. |

**Example.** You request six answers. Five distinct answers arrive and one is filled, leaving **4 ready**. Another player uses one of the four and the extension detects it, leaving **3 ready**. If you now press **Prepare more** and four new unique answers arrive, the counter increases to **7 ready**. Your current suggestion remains in place.

The extension compares answers after normalising case and removing punctuation, spaces and accents. For example, *São Tomé* and *Sao Tome* can match. Different aliases or spellings can still get through. The extension also skips suggestions that exceed a detected field length limit.

### Managing usage

Batch size is a request target, not a spending cap. A request includes the category, instructions and up to 100 excluded entries. Previously used answers and queued alternatives can increase the amount of text sent. Output length, refills, retries and the chosen provider all affect cost.

- Start with three suggestions and check your provider’s usage dashboard after one practice round.
- Use **Next answer** to consume existing suggestions. **Prepare more** deliberately makes another request.
- Automatic loading pauses after six batches for a prompt. Manual requests and retries can add more calls.
- Set provider spending controls where available and check whether they enforce a limit or only send notifications.
- Stop when you finish. Turning off **Auto answer** only changes submission behaviour. The extension can still request suggestions.

### Timeouts and retries

The extension reads answers as they arrive. It can use a complete answer before the full response finishes.

| Condition | Behaviour |
| --- | --- |
| Data keeps arriving | Each incoming chunk resets the 10-second inactivity timer. A separate 28-second overall limit still applies. |
| A request fails after useful answers arrive | Complete suggestions stay available. An unfinished line may be discarded. |
| A temporary failure occurs before any new usable answer arrives | The extension waits about 0.6 seconds and can retry once, requesting at most five suggestions. |
| The tab is hidden or the prompt changes before retry | The old request does not automatically retry against a different visible prompt. |
| The provider rejects the key or returns a quota error | Check the account before retrying. Repeated requests will not fix a rejected key. |
| Automatic recovery fails | Check the message, then use **Retry batch**. |

A retry is another API request. The provider may have processed the first one even if the extension timed out. Pressing **Stop** prevents old results being applied but cannot retract a request already sent.

## Troubleshooting

<details>
<summary><strong>The panel is missing, minimised or duplicated</strong></summary>

Open your browser’s extensions page. Check that Krillion Auto Answer is enabled and has permission to run on Krillion. Reload the extension and refresh the game tab. Press **Alt + M** if only the header appears. For two panels, disable older Deep Pick or duplicate unpacked copies, then refresh again.

</details>

<details>
<summary><strong>The browser says the manifest is missing</strong></summary>

Extract the archive first. Select the folder where you can see `manifest.json` directly. If there is another folder between your selection and the manifest, open that folder and select it instead. Keep the JavaScript and HTML files alongside the manifest.

</details>

<details>
<summary><strong>“Check the key and selected provider” or “key rejected”</strong></summary>

The first message comes from the local format check. Select the provider first and paste only its raw key, without quotes, spaces, an environment variable name or an HTTP header. A rejection after **Start** comes from the provider. Check for an expired or revoked key, wrong project, missing model access or insufficient permissions. Never post the key to a public issue.

</details>

<details>
<summary><strong>“Waiting for a prompt” or answers are ready but the field stays empty</strong></summary>

Check that the game tab is visible and the correct mode is selected. Wait for an editable answer field and your turn. The extension looks for one eligible text field and avoids replacing text you typed. Close unrelated forms, clear any unwanted text and try **Alt + R** on the correct category. If several fields are visible, stop and inspect the page before continuing.

</details>

<details>
<summary><strong>“Quota or rate limit reached”, timeout or connection failure</strong></summary>

A rate limit can be temporary. Wait before trying again and review the provider’s usage, credit balance and model limits. For repeated timeouts, try a smaller batch, check the provider’s service status and confirm the extension has access to the chosen API host. If the extension was reloaded, refresh Krillion and re-enter the key.

</details>

<details>
<summary><strong>The game rejected a suggestion or “Submission attempted” appeared</strong></summary>

“Submission attempted” means the extension tried to send an answer. Only the game can confirm acceptance. Check the exact category, spelling, turn and previously used answers. If the field remains open, try **Next answer**. If the round has ended, stop and start again on the next prompt. No control reverses a final submission.

</details>

<details>
<summary><strong>My settings are still there but the API key disappeared</strong></summary>

Panel preferences use persistent local storage. Keys and the provider selection use temporary session storage. Re-enter a key after restarting the browser, disabling the extension or reloading it. If you use multiple browser profiles, open settings in the profile where you installed the extension.

</details>

## Privacy and permissions

The extension talks directly to the selected provider. It has no project-operated backend, analytics service or automatic fallback provider.

| Data or permission | Purpose | Destination or lifetime |
| --- | --- | --- |
| Krillion page access | Read the visible prompt, answer field, turn indicators, feedback and used answers. Fill the answer box and optionally submit. | Content script runs on HTTPS pages at `krillion.io` and `www.krillion.io`. |
| API key and active provider | Authorise calls to the selected API. | Extension session storage. The selected key is sent to its provider in request headers. |
| Prompt and exclusions | Generate fresh suggestions while avoiding repeats. | The selected provider receives detected or manually selected text and exclusions. Its own retention terms apply. |
| Panel preferences | Remember mode, batch sizes, position and minimised state. | Extension local storage in this browser profile. |
| Current answers | Keep the active queue, compare duplicates and track attempts. | Page memory. The active queue is cleared on stop, prompt replacement or refresh. |
| Clipboard | Copy the current suggestion when you press **Copy**. | Your system clipboard. |

The manifest lists `api.openai.com`, `api.anthropic.com` and `generativelanguage.googleapis.com` so the background worker can contact whichever provider you select. Check [manifest.json](manifest.json) before installing a modified copy.

**If a key is exposed**, revoke it in the provider dashboard, check recent usage and replace it with a fresh key. **Forget key** removes the local copy for the selected provider. It does not revoke the credential at the provider.

## Maintenance

### Updating an unpacked installation

1. Stop the current session. Download the new release and extract it separately.
2. Review the release notes and any changes to permissions in `manifest.json`.
3. Replace the extension files in the folder already loaded by your browser. Keep a backup if you want to roll back.
4. On the extensions page, click **Reload** for Krillion Auto Answer. Refresh the game tab, re-enter your API key and test with **Auto answer** off.

### Removing the extension

Stop the session. Use **Forget key** for any saved provider keys you want to clear, then select **Remove** on the browser’s extensions page. Refresh Krillion and delete the extracted folder if you no longer need it. Revoke dedicated keys separately in the provider dashboard.

## Developer notes

The extension uses Manifest V3, plain JavaScript and HTML. To inspect a development checkout, load the repository root as an unpacked extension.

| File | Responsibility |
| --- | --- |
| [manifest.json](manifest.json) | Browser permissions, matched pages, service worker and popup registration. |
| [pick.js](pick.js) | Shadow DOM panel, drag behaviour, prompt and turn detection, queue management, retries and optional submission. |
| [worker.js](worker.js) | Provider requests, streaming response parsing, timeouts and answer filtering. |
| [settings.html](settings.html) | Provider picker and API key form. |
| [settings.js](settings.js) | Key format checks, provider selection and session storage. |

The content script checks the visible page about every 100 milliseconds while running. It sends a request when a batch is needed. **It does not call the AI provider every 100 milliseconds.** Each request has a token so streamed answers can be matched to the active batch.

### Quick regression check

- Load the extension with no key. Check that **Start** directs you to API settings.
- Save a key and practise with auto submission off. Check **Copy**, **Next answer** and **Prepare more**.
- Change the batch size in each mode, drag the panel and refresh. Verify that preferences persist and auto submission starts off.
- Stop while a request is pending. Confirm that late answers do not fill the field.
- Test turn changes and rejection handling only in an agreed private round.

### Reporting a problem

Include your browser and version, extension version, provider name, game mode, batch size, whether Auto answer was enabled, the exact panel message and steps to reproduce it. Describe what you expected and what happened. Redact keys, account details, player names, private chats and room codes from screenshots or logs.
