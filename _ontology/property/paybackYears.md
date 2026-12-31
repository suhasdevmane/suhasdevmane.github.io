---
title: "ontosage:paybackYears"
layout: post
permalink: /ontology/property/paybackYears/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › paybackYears

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#paybackYears` |
| Label | payback time in years |
| Kind | datatype property |
| Domain | [`ontosage:SavingMeasure`]({{ '/ontology/class/SavingMeasure/' | relative_url }}) |
| Range | `xsd:decimal` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The cost divided by the money saved in a year.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`saving_measure`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#saving_measure) | `payback_years` | `xsd:decimal` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:paybackYears a owl:DatatypeProperty ;
    rdfs:label "payback time in years"@en ;
    rdfs:comment "The cost divided by the money saved in a year."@en ;
    rdfs:domain ontosage:SavingMeasure ;
    rdfs:range xsd:decimal .
```
{% endraw %}
