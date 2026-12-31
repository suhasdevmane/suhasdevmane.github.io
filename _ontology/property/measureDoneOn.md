---
title: "ontosage:measureDoneOn"
layout: post
permalink: /ontology/property/measureDoneOn/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › measureDoneOn

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#measureDoneOn` |
| Label | done on |
| Kind | datatype property |
| Domain | [`ontosage:SavingMeasure`]({{ '/ontology/class/SavingMeasure/' | relative_url }}) |
| Range | `xsd:date` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The day the measure was finished and in use.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`saving_measure`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#saving_measure) | `done_on` | `xsd:date` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:measureDoneOn a owl:DatatypeProperty ;
    rdfs:label "done on"@en ;
    rdfs:comment "The day the measure was finished and in use."@en ;
    rdfs:domain ontosage:SavingMeasure ;
    rdfs:range xsd:date .
```
{% endraw %}
