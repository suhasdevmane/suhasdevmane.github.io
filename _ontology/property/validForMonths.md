---
title: "ontosage:validForMonths"
layout: post
permalink: /ontology/property/validForMonths/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › validForMonths

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#validForMonths` |
| Label | valid for months |
| Kind | datatype property |
| Domain | [`ontosage:CompetencyRecord`]({{ '/ontology/class/CompetencyRecord/' | relative_url }}) |
| Range | `xsd:integer` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

How many MONTHS a competency, a training or an induction counts for before it has to be renewed.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`competency`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#competency) | `valid_for_months` | `xsd:integer` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:validForMonths a owl:DatatypeProperty ;
    rdfs:label "valid for months"@en ;
    rdfs:comment "How many MONTHS a competency, a training or an induction counts for before it has to be renewed."@en ;
    rdfs:domain ontosage:CompetencyRecord ;
    rdfs:range xsd:integer .
```
{% endraw %}
