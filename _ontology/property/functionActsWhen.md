---
title: "ontosage:functionActsWhen"
layout: post
permalink: /ontology/property/functionActsWhen/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › functionActsWhen

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#functionActsWhen` |
| Label | acts when |
| Kind | datatype property |
| Domain | [`ontosage:BuildingFunction`]({{ '/ontology/class/BuildingFunction/' | relative_url }}) |
| Range | `xsd:string` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

What sets the function off, with its limit where there is one.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`building_function`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#building_function) | `acts_when` | `xsd:string` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:functionActsWhen a owl:DatatypeProperty ;
    rdfs:label "acts when"@en ;
    rdfs:comment "What sets the function off, with its limit where there is one."@en ;
    rdfs:domain ontosage:BuildingFunction ;
    rdfs:range xsd:string .
```
{% endraw %}
