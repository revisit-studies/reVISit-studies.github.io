# Installation

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

ReVISit is open source, and you create a study by editing your own copy of its code. There are two ways to get that copy:

- **[Template repository](#starting-from-the-template-repository-recommended) (recommended):** a minimal setup based on the latest stable release, without the demo studies. Best for building your own studies.
- **[Fork of the study repository](#forking-the-study-repository):** the full codebase with all demo studies, on any branch, including `dev` for upcoming features. Best for following the latest changes or contributing to reVISit.

## Installing Required Software

Install these tools before cloning and running a study locally:

- [Visual Studio Code](https://code.visualstudio.com/), or another editor with JSON support.
- [Git](https://git-scm.com/downloads), so you can clone the template repository and share changes with collaborators.
- [Node.js 24 LTS](https://nodejs.org/en/download), including its bundled NPM. Use the latest patch release of Node.js 24.

The project installs its own TypeScript compiler and Vite build tools with its packages. You do not need to install these tools globally.

:::info
reVISit uses Yarn 1 (also called Yarn Classic) by default, and the commands in these docs use it. You install Yarn with NPM, which comes with Node.js, so you usually do not need to install NPM separately. If NPM is not installed for any reason, review the [NPM documentation](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm) to get started.
:::

You can check whether Git, Node.js, and NPM are already installed with:

```bash
git --version
node --version
npm --version
```

<details>
<summary><strong>Troubleshooting NPM for Windows users</strong></summary>

On Windows, you can install Node.js and NPM using the Windows installer. In some cases, `npm` is installed correctly but the PATH is not set. If you get an error while checking your Node.js or NPM version, try this:

Check where Node.js and NPM are installed:

```powershell
where.exe node
where.exe npm
```

Then check your environment variables: press `Win`, search for `Environment Variables`, click `Edit the System Environment Variables` > `Environment Variables` > `Path` > `Edit`, and confirm the paths above are listed.

If `npm --version` still fails, run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then close PowerShell, open a new window, and try again.

</details>

Install Yarn 1 with NPM:

```bash
npm i -g yarn
```

:::note
If your machine restricts global installs, run the command with administrator permissions:

<Tabs>
<TabItem value="linux" label="Mac/Linux">
```bash
sudo npm i -g yarn
```
</TabItem>
<TabItem value="win" label="Windows">
```powershell
npm install -g yarn --allow-scripts=yarn
```
</TabItem>
</Tabs>
:::

After installing Yarn, check that it was installed correctly:

```bash
yarn --version
```

The version should start with `1.`. The official Yarn website mostly documents newer versions (Yarn 2 and later), which work differently; for Yarn 1, see the [Yarn Classic documentation](https://classic.yarnpkg.com/en/docs/install). If you already use a newer Yarn through Corepack, it switches to the version reVISit needs automatically.

<details>
<summary><strong>Using NPM instead of Yarn</strong></summary>

reVISit also works with NPM, so you can skip installing Yarn. Replace the Yarn commands in these docs as follows:

| Yarn | NPM |
| --- | --- |
| `yarn install` | `npm install` |
| `yarn serve` | `npm run serve` |
| `yarn build` | `npm run build` |

Use the same package manager for installing packages and for running commands. Mixing Yarn and NPM in one repository folder can lead to confusing errors.

</details>

## Starting from the Template Repository (Recommended)

Navigate to the [template repository](https://github.com/revisit-studies/template), and click the “Use this template” button. This will create a new repository in your GitHub account with the same files as the template repository, based on the latest stable release of reVISit.

![Use this template button](./img/template-repo.png)

:::info
Choose a name for your repository, such as `my-study`. When you are ready to share your study online, follow the [deployment guide](../data-and-deployment/deploying-to-static-website.md).
:::

![Create a new repository from the template](./img/create-new-repo.png)

Unlike a fork, a repository created from the template isn't linked to the reVISit repository, and you can create as many as you like.

:::info
GitHub will likely warn you about **“Possible valid secrets detected”**. You can ignore this warning: the Firebase API key in the template is not a secret and is meant to be public in client-side code. For more information, see the [Firebase documentation on API keys](https://firebase.google.com/docs/projects/api-keys#api_key_security_recommendations).
:::

### Cloning Your Template Repository

After GitHub creates your repository from the template, open the repository page and click “Code”. Copy its HTTPS clone URL. In the commands below, replace `your-github-name` and `your-repository-name` with your GitHub account or organization and repository name:

```bash
git clone https://github.com/your-github-name/your-repository-name.git
cd your-repository-name
```

![Copy the repository clone URL from GitHub](./img/clone-repo.png)

:::note
If you have not configured GitHub authentication locally, you can use “Download ZIP”.
:::

## Running the Local Server

In the repository folder (`cd your-repository-name`, if you opened a new terminal), install the packages that reVISit needs to run:

```bash
yarn install
```

Once this is finished, start the local server:

```bash
yarn serve
```

This starts a local web server at [http://localhost:8080/](http://localhost:8080/), or at the URL printed in the terminal if that port is in use. The site updates automatically whenever you change a file.

The site shows the studies registered in your local `public/global.json` file. If you started from the template repository, this list is empty, so the landing page has no studies yet: [Setting Up Your First Study](./your-first-study.md) walks you through creating and registering your first one. If you forked the study repository, you'll see all demo studies, which are a good way to explore what reVISit can do.

### Checking Your Study Before Deployment

From the same repository folder, run:

```bash
yarn build
```

This checks TypeScript and creates the deployable website in `dist`. Resolve any reported errors before deploying.

Next, follow [Setting Up Your First Study](./your-first-study.md). Before collecting participant data online, [connect your own cloud database](../data-and-deployment/connecting-to-cloud-database.md) and [deploy your study](../data-and-deployment/deploying-to-static-website.md).

## Forking the Study Repository

Fork the study repository if you want all demo studies, want to follow the `dev` branch, or plan to contribute to reVISit. Your fork stays linked to the reVISit repository, which makes it easy to pull in updates but can be more complex to manage.

Open the [study repository](https://github.com/revisit-studies/study) and click **Fork**. Your changes only affect your fork, not the main repository.

![Fork button](./img/fork-repo.png)

:::info
GitHub allows only one fork of a repository per account. For a second copy, clone your fork, create a new empty repository, and point your clone to it with `git remote set-url origin <new-repository-url>`.
:::

Then [clone your fork](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository) to your computer and follow [Running the Local Server](#running-the-local-server).

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
codeLinks={[
{name: "ReVISit Template Repository", url: "https://github.com/revisit-studies/template"},
{name: "ReVISit Main Repository", url: "https://github.com/revisit-studies/study"}
]}
referenceLinks={[
{name: "Cloning Repository", url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository"},
{name: "Visual Studio Code Installation", url: "https://code.visualstudio.com/"},
{name: "Git Installation", url: "https://git-scm.com/downloads"},
{name: "Node.js Installation", url: "https://nodejs.org/en"},
{name: "NPM Installation", url: "https://docs.npmjs.com/downloading-and-installing-node-js-and-npm"},
{name: "Yarn Classic Installation", url: "https://classic.yarnpkg.com/en/docs/install"}
]}
/>
