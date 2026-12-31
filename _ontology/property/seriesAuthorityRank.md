---
title: "ontosage:seriesAuthorityRank"
layout: post
permalink: /ontology/property/seriesAuthorityRank/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › seriesAuthorityRank

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#seriesAuthorityRank` |
| Label | series authority rank |
| Kind | datatype property |
| Domain | not declared (any subject) |
| Range | `xsd:integer` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

Set on a time-series store (the object of ref:storedAt). When one place has several sensors for the same quantity, the series in the store with the LOWEST rank is quoted first and the others are named beside it; a store without a rank comes after every ranked one. A series that holds no reading in the period asked about never stops the next one from answering.

## Examples

- 1

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:seriesAuthorityRank a owl:DatatypeProperty ;
    rdfs:label "series authority rank"@en ;
    rdfs:comment "Set on a time-series store (the object of ref:storedAt). When one place has several sensors for the same quantity, the series in the store with the LOWEST rank is quoted first and the others are named beside it; a store without a rank comes after every ranked one. A series that holds no reading in the period asked about never stops the next one from answering."@en ;
    rdfs:range xsd:integer ;
    skos:example "1" .
```
{% endraw %}
