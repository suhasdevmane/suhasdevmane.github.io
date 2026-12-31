---
title: "ontosage:functionActs"
layout: post
permalink: /ontology/property/functionActs/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › functionActs

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#functionActs` |
| Label | acts |
| Kind | datatype property |
| Domain | [`ontosage:BuildingFunction`]({{ '/ontology/class/BuildingFunction/' | relative_url }}) |
| Range | `xsd:string` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

Whether it acts by itself, on a schedule or by a person.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`building_function`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#building_function) | `acts` | `xsd:string` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:functionActs a owl:DatatypeProperty ;
    rdfs:label "acts"@en ;
    rdfs:comment "Whether it acts by itself, on a schedule or by a person."@en ;
    rdfs:domain ontosage:BuildingFunction ;
    rdfs:range xsd:string .
```
{% endraw %}
