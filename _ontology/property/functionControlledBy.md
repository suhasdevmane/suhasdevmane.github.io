---
title: "ontosage:functionControlledBy"
layout: post
permalink: /ontology/property/functionControlledBy/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › functionControlledBy

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#functionControlledBy` |
| Label | controlled by |
| Kind | datatype property |
| Domain | [`ontosage:BuildingFunction`]({{ '/ontology/class/BuildingFunction/' | relative_url }}) |
| Range | `xsd:string` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The role that can change it. A role or a team, never a person.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`building_function`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#building_function) | `controlled_by` | `xsd:string` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:functionControlledBy a owl:DatatypeProperty ;
    rdfs:label "controlled by"@en ;
    rdfs:comment "The role that can change it. A role or a team, never a person."@en ;
    rdfs:domain ontosage:BuildingFunction ;
    rdfs:range xsd:string .
```
{% endraw %}
