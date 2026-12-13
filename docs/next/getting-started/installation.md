# Installation

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

ReVISit project is open-source – meaning anyone can see the entire codebase. Most of the work that is done to create a new study is done by making changes to this codebase.

For most users, the best place to start is the template repository (first option below). If you want all demos and tighter upstream parity, or are considering contributing to reVISit, we recommend you fork the repository instead.

## Installing Required Software

Install these tools before cloning and running a study locally:

- [Visual Studio Code](https://code.visualstudio.com/), or another editor with JSON support.
- [Git](https://git-scm.com/downloads), so you can clone the template repository and share changes with collaborators.
- [Node.js 24 LTS](https://nodejs.org/en/download), including its bundled NPM. Use the latest patch release of Node.js 24.

The project installs its own TypeScript compiler and Vite build tools with its packages. You do not need to install these tools globally.

:::info
reVISit uses Yarn by default, and the commands in these docs use Yarn. You install Yarn with NPM, which comes with Node.js, so you usually do not need to install NPM separately. If NPM is not installed for any reason, review the [NPM documentation](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm) to get started.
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

Yarn can be installed using NPM. Run the following command to install Yarn:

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

You can then clone this new repository to your local machine and start making changes to it and share it with collaborators as desired.

This template is a minimal setup intended for creating your own study project quickly. Unlike the main `study` repository, it does not include all demo studies, so the codebase is easier to navigate and customize.

This is the preferred approach when you do not need cutting-edge changes (for example, from `dev`) and want a more stable baseline to build from. Unlike a fork, the new repository is not linked to the upstream repository's fork network, which helps keep your project lightweight and focused on your own study. You can also create as many repositories as you want from the template, which is not possible with forking.

:::info
Most likely, you will **receive a warning from GitHub about a potential security issue** as an API key is being shared, with a subject like “Possible valid secrets detected”.
You can safely ignore this warning. The reason for this is that the Firebase API key is not a secret key, and it is intended to be shared publicly in client-side code. For more information, see the [Firebase documentation on API keys](https://firebase.google.com/docs/projects/api-keys#api_key_security_recommendations).
:::

### Clone your template repository

After GitHub creates your repository from the template, open the repository page and click “Code”. Copy its HTTPS clone URL. In the commands below, replace `your-github-name` and `your-repository-name` with your GitHub account or organization and repository name:

```bash
git clone https://github.com/your-github-name/your-repository-name.git
cd your-repository-name
```

![Copy the repository clone URL from GitHub](./img/clone-repo.png)

:::note
If you have not configured GitHub authentication locally, you can use “Download ZIP”.
:::

## Run the Local Server

Run the following commands in the repository folder containing `package.json`. If you have opened a new terminal since cloning, navigate to that folder first:

```bash
cd your-repository-name
```

Then install the packages that reVISit needs to run:

```bash
yarn install
```

Once this is finished, start the local server:

```bash
yarn serve
```

This will launch a local web server where you can view and interact with reVISit. By default, you can access it by visiting [http://localhost:8080/](http://localhost:8080/). Any change you make to the code will automatically update the website.

Local development always uses the root path `/`, even if you set `VITE_BASE_PATH` for a deployed build. If port 8080 is already in use, open the URL printed by the terminal.

:::warning
If `yarn install` or `yarn serve` says it cannot find `package.json`, you are probably not inside the repository folder. Run `cd your-repository-name` first, then try the command again.
:::

When you visit the site, you'll see the studies registered in your local `public/global.json` file. You can interact with any of these studies to get some familiarity (and hopefully some inspiration) for how reVISit can help you quickly launch a crowd-sourced visualization study.

:::note
If you started from the template repository, this will be a smaller set of starter tutorial studies.
:::

### Check your study before deployment

From the same repository folder, run:

```bash
yarn build
```

This checks TypeScript and creates the deployable website in `dist`. Resolve any reported errors before deploying. When `VITE_BASE_PATH` is absent, the build uses `/`; the GitHub Pages workflow supplies its own path automatically.

You can now follow the [Study Config tutorial](../tutorial/config.json.md). Before collecting Participant data online, [connect your own cloud database](../data-and-deployment/connecting-to-cloud-database.md) and [deploy your study](../data-and-deployment/deploying-to-static-website.md).

## Forking the Study Repository

**An advanced alternative to using the template repository**

:::info
Forking the main repository is the right choice if you're considering contributing back to ReVISit, or want to stay up-to-date with the latest changes by trying out the `dev` branch.
:::

Forking the repository is a more advanced option that allows you to have a copy of the entire `study` repository in your GitHub account. This means that you will have access to all the demo studies and that you can choose to follow the latest changes from the main repository (e.g., by following the `dev` branch). However, it also means that your repository will be linked to the upstream repository's fork network, which can make it more complex to manage.

To fork, start by navigating to the following GitHub repository: https://github.com/revisit-studies/study

You should see a “fork” button on the same row as the name of the repository. When you fork a repository, you are essentially creating your own copy of the repository in your GitHub account. This means that any changes you commit and push to this new repository will not affect the main source code.

![Fork button](./img/fork-repo.png)

:::info
GitHub only allows you to fork a repository once. If you have already forked the repository, you will need to clone the repository to your local machine, create a new repo on your account, and run `git remote set-url origin new.git.url/here` to allow you to have 2 versions of the repository in your account.
:::

When forking the repository, you will be prompted for some basic information about this repository (such as the desired name). Once you've forked the repository into your own GitHub account, you can [clone the repository to your local computer](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository).

:::info
After cloning, follow [Run the Local Server](#run-the-local-server), then use the [deployment guide](../data-and-deployment/deploying-to-static-website.md) to publish it.
:::

After the repository is on your local machine, you will have the entire codebase for your personal use. Any changes that you make to this repository can be committed and then pushed to your forked repository for other users in your organization to see.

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
{name: "Yarn Installation", url: "https://yarnpkg.com/getting-started/install"}
]}
/>
