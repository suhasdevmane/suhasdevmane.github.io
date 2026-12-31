---
title: "ontosage:moneySavedPerYear"
layout: post
permalink: /ontology/property/moneySavedPerYear/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › moneySavedPerYear

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#moneySavedPerYear` |
| Label | money saved per year |
| Kind | datatype property |
| Domain | [`ontosage:SavingMeasure`]({{ '/ontology/class/SavingMeasure/' | relative_url }}) |
| Range | `xsd:decimal` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The saving in a year at the unit rate of the tariff in force: of the measured saving where there is one, else of the expected one.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`saving_measure`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#saving_measure) | `money_saved_per_year` | `xsd:decimal` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:moneySavedPerYear a owl:DatatypeProperty ;
    rdfs:label "money saved per year"@en ;
    rdfs:comment "The saving in a year at the unit rate of the tariff in force: of the measured saving where there is one, else of the expected one."@en ;
    rdfs:domain ontosage:SavingMeasure ;
    rdfs:range xsd:decimal .
```
{% endraw %}
