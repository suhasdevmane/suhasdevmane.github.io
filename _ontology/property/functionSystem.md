---
title: "ontosage:functionSystem"
layout: post
permalink: /ontology/property/functionSystem/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › functionSystem

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#functionSystem` |
| Label | system |
| Kind | datatype property |
| Domain | [`ontosage:BuildingFunction`]({{ '/ontology/class/BuildingFunction/' | relative_url }}) |
| Range | `xsd:string` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The building system the function belongs to: heating, hot water, cooling, ventilation, lighting, envelope, electricity, EV charging, monitoring, fire, security, access, water, waste, network, assistance or privacy.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`building_function`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#building_function) | `system` | `xsd:string` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:functionSystem a owl:DatatypeProperty ;
    rdfs:label "system"@en ;
    rdfs:comment "The building system the function belongs to: heating, hot water, cooling, ventilation, lighting, envelope, electricity, EV charging, monitoring, fire, security, access, water, waste, network, assistance or privacy."@en ;
    rdfs:domain ontosage:BuildingFunction ;
    rdfs:range xsd:string .
```
{% endraw %}
