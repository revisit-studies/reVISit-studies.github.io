# BuiltInValidationType

> **BuiltInValidationType** = `"email"` \| `"phoneNumber"` \| `"usPhoneNumber"` \| `"url"`

Defined in: [parser/types.ts:696](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L696)

The built-in validation operations available for short text responses.

- `email`: An email in `local@domain.tld` format, such as `test@revisit.dev`.
- `phoneNumber`: An international phone number containing 7–15 digits, with an optional leading `+` and hyphens between digits.
- `usPhoneNumber`: A 10-digit US phone number in `000-000-0000` format.
- `url`: An absolute HTTP or HTTPS URL, such as `https://revisit.dev`.
