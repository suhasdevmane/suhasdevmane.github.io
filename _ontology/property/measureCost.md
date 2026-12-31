---
title: "ontosage:measureCost"
layout: post
permalink: /ontology/property/measureCost/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › measureCost

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#measureCost` |
| Label | cost |
| Kind | datatype property |
| Domain | [`ontosage:SavingMeasure`]({{ '/ontology/class/SavingMeasure/' | relative_url }}) |
| Range | `xsd:decimal` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

What the measure cost, or is expected to cost.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`saving_measure`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#saving_measure) | `cost` | `xsd:decimal` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:measureCost a owl:DatatypeProperty ;
    rdfs:label "cost"@en ;
    rdfs:comment "What the measure cost, or is expected to cost."@en ;
    rdfs:domain ontosage:SavingMeasure ;
    rdfs:range xsd:decimal .
```
{% endraw %}
