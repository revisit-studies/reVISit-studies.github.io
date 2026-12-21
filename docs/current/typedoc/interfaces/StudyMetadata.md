# StudyMetadata

Defined in: [parser/types.ts:109](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L109)

The StudyMetadata is used to describe certain properties of a study.
Some of this data is displayed on the landing page when running the app, such as the title and description.
Below is an example of a StudyMetadata entry in your study configuration file:
```json
"studyMetadata" : {
  "title": "My New Study",
  "version": "pilot",
  "authors": [
    "Jane Doe",
    "John Doe"
  ],
  "date": "2026-02-23",
  "description": "This study is meant to test your ability.",
  "organizations": [
    "The reVISit Team",
    "The Other Team"
  ]
}
```

## Properties

| Property | Type | Description | Defined in |
| ------ | ------ | ------ | ------ |
| <a id="authors"></a> `authors` | `string`[] | The authors of your study. | [parser/types.ts:115](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L115) |
| <a id="date"></a> `date` | `string` | The date of your study, may be useful for the researcher. | [parser/types.ts:117](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L117) |
| <a id="description"></a> `description` | `string` | The description of your study, shown on the landing page. | [parser/types.ts:119](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L119) |
| <a id="organizations"></a> `organizations` | `string`[] | The organizations that are associated with your study. | [parser/types.ts:121](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L121) |
| <a id="thumbnail"></a> `thumbnail?` | `string` | An optional preview image of your study, shown at the top of its landing-page card. This should be a relative path from the public folder or an absolute URL. | [parser/types.ts:123](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L123) |
| <a id="title"></a> `title` | `string` | The title of your study, shown on the landing page. | [parser/types.ts:111](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L111) |
| <a id="version"></a> `version` | `string` | The version of your study. When you change a configuration file after a study has already been distributed to participants, you can change the version number so that the participants who see this new configuration file can be identified. | [parser/types.ts:113](https://github.com/revisit-studies/study/blob/c9e9ae8eae9d7e8b6084563975ec777861ee0f1f/src/parser/types.ts#L113) |
