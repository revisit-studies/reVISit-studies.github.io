# User Management

Use [Firebase](../data-and-deployment/firebase/setup.md) or [Supabase](../data-and-deployment/supabase/setup.md) authentication to control who can open analysis and management pages. Review your database and file storage permissions separately.

## How does authentication work in reVISit?

Enable authentication before sharing your deployment. Otherwise, anyone who reaches the settings page can become the first administrator. Sign in with [Google for Firebase](../data-and-deployment/firebase/enabling-authentication.md) or [GitHub for Supabase](../data-and-deployment/supabase/enabling-authentication.md), then add the other administrators.

Administrators sign in to use analysis and management pages. Participants can still open a study link without creating an account. Their responses and recordings may identify them even if they sign in anonymously.

## Recovering from lost access

If another administrator can sign in, ask them to add your account. Only reset authentication if all administrators have lost access.

:::warning
Restrict public access to the deployment before resetting authentication. The reset affects every study on this deployment, and the first person to enable authentication afterward becomes an administrator.
:::

### Firebase

#### `user-management` collection

In Firestore, open the `user-management` collection. The `adminUsers` document lists administrators in `adminUsersList`. The `authentication` document holds the `isEnabled` setting.

#### How to Reset Authentication

Back up the `user-management` collection, then delete only that collection. [Enable authentication again](../data-and-deployment/firebase/enabling-authentication.md), sign in with Google and add the other administrators. Verify access before reopening the deployment.

### Supabase

#### Find the access settings {/* #the-user_management-table-row */}

In the Supabase **Table Editor**, open the `revisit` table. Find the row with an empty `studyId` and `docId` equal to `user-management`. Its `data` column contains the administrator list (`adminUsers.adminUsersList`) and authentication setting (`authentication.isEnabled`).

#### How to Reset Authentication

Back up the `user-management` row, then delete only that row. [Enable authentication again](../data-and-deployment/supabase/enabling-authentication.md), sign in with GitHub and add the other administrators. Verify access before reopening the deployment.

import StructuredLinks from '@site/src/components/StructuredLinks/StructuredLinks.tsx';

<StructuredLinks
    referenceLinks={[
        {name: "Firebase Setup", url: "../../data-and-deployment/firebase/setup"},
        {name: "Firebase Authentication", url: "https://firebase.google.com/products/auth"},
        {name: "Supabase Setup", url: "../../data-and-deployment/supabase/setup"},
    ]}
/>
