---
title: "ontosage:functionInPlace"
layout: post
permalink: /ontology/property/functionInPlace/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › functionInPlace

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#functionInPlace` |
| Label | in place |
| Kind | datatype property |
| Domain | [`ontosage:BuildingFunction`]({{ '/ontology/class/BuildingFunction/' | relative_url }}) |
| Range | `xsd:string` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

yes, partly or no. 'No' is stated so that the question has an answer.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`building_function`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#building_function) | `in_place` | `xsd:string` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:functionInPlace a owl:DatatypeProperty ;
    rdfs:label "in place"@en ;
    rdfs:comment "yes, partly or no. 'No' is stated so that the question has an answer."@en ;
    rdfs:domain ontosage:BuildingFunction ;
    rdfs:range xsd:string .
```
{% endraw %}
