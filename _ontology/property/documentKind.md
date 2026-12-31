---
title: "ontosage:documentKind"
layout: post
permalink: /ontology/property/documentKind/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › documentKind

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#documentKind` |
| Label | document kind |
| Kind | datatype property |
| Domain | [`ontosage:HandoverRecord`]({{ '/ontology/class/HandoverRecord/' | relative_url }}) |
| Range | `xsd:string` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The kind of document a handover record is about: an O and M manual, an as-built drawing set, a commissioning certificate. Whether it is HELD is the record's status, never its existence.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`handover`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#handover) | `document_kind` | `xsd:string` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:documentKind a owl:DatatypeProperty ;
    rdfs:label "document kind"@en ;
    rdfs:comment "The kind of document a handover record is about: an O and M manual, an as-built drawing set, a commissioning certificate. Whether it is HELD is the record's status, never its existence."@en ;
    rdfs:domain ontosage:HandoverRecord ;
    rdfs:range xsd:string .
```
{% endraw %}
