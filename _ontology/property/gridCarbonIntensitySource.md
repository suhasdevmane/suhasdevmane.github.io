---
title: "ontosage:gridCarbonIntensitySource"
layout: post
permalink: /ontology/property/gridCarbonIntensitySource/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › gridCarbonIntensitySource

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#gridCarbonIntensitySource` |
| Label | source of the grid carbon intensity |
| Kind | datatype property |
| Domain | [`brick:Building`](https://ontology.brickschema.org/1.4/#brick:Building) |
| Range | `xsd:string` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

Where the declared emission factor comes from (the published factor set and year), quoted beside every figure computed from it.

## Turtle

{% raw %}
```turtle
@prefix brick: <https://brickschema.org/schema/Brick#> .
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:gridCarbonIntensitySource a owl:DatatypeProperty ;
    rdfs:label "source of the grid carbon intensity"@en ;
    rdfs:comment "Where the declared emission factor comes from (the published factor set and year), quoted beside every figure computed from it."@en ;
    rdfs:domain brick:Building ;
    rdfs:range xsd:string .
```
{% endraw %}
