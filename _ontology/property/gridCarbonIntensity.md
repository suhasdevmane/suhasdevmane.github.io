---
title: "ontosage:gridCarbonIntensity"
layout: post
permalink: /ontology/property/gridCarbonIntensity/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › gridCarbonIntensity

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#gridCarbonIntensity` |
| Label | grid electricity carbon intensity (gCO2e per kWh) |
| Kind | datatype property |
| Domain | [`brick:Building`](https://ontology.brickschema.org/1.4/#brick:Building) |
| Range | `xsd:decimal` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The emission factor the building's owner applies to the electricity it draws, in grams of CO2-equivalent per kWh. An electricity total times this factor is the emissions a carbon question asks for; a building that declares none is told so, never given a national average.

## Examples

- "207.05"^^xsd:decimal

## Turtle

{% raw %}
```turtle
@prefix brick: <https://brickschema.org/schema/Brick#> .
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:gridCarbonIntensity a owl:DatatypeProperty ;
    rdfs:label "grid electricity carbon intensity (gCO2e per kWh)"@en ;
    rdfs:comment "The emission factor the building's owner applies to the electricity it draws, in grams of CO2-equivalent per kWh. An electricity total times this factor is the emissions a carbon question asks for; a building that declares none is told so, never given a national average."@en ;
    rdfs:domain brick:Building ;
    rdfs:range xsd:decimal ;
    skos:example "\"207.05\"^^xsd:decimal" .
```
{% endraw %}
