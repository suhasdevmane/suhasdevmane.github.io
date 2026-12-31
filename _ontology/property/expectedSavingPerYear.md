---
title: "ontosage:expectedSavingPerYear"
layout: post
permalink: /ontology/property/expectedSavingPerYear/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › expectedSavingPerYear

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#expectedSavingPerYear` |
| Label | expected saving per year |
| Kind | datatype property |
| Domain | [`ontosage:SavingMeasure`]({{ '/ontology/class/SavingMeasure/' | relative_url }}) |
| Range | `xsd:decimal` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The estimate made before the measure was carried out. Never given as what was saved.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`saving_measure`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#saving_measure) | `expected_saving_per_year` | `xsd:decimal` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:expectedSavingPerYear a owl:DatatypeProperty ;
    rdfs:label "expected saving per year"@en ;
    rdfs:comment "The estimate made before the measure was carried out. Never given as what was saved."@en ;
    rdfs:domain ontosage:SavingMeasure ;
    rdfs:range xsd:decimal .
```
{% endraw %}
