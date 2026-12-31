---
title: "ontosage:measureSystem"
layout: post
permalink: /ontology/property/measureSystem/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › measureSystem

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#measureSystem` |
| Label | system |
| Kind | datatype property |
| Domain | [`ontosage:SavingMeasure`]({{ '/ontology/class/SavingMeasure/' | relative_url }}) |
| Range | `xsd:string` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The building system that is changed: lighting, heating, ventilation, cooling, hot water, water, electricity, envelope or behaviour.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`saving_measure`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#saving_measure) | `system` | `xsd:string` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:measureSystem a owl:DatatypeProperty ;
    rdfs:label "system"@en ;
    rdfs:comment "The building system that is changed: lighting, heating, ventilation, cooling, hot water, water, electricity, envelope or behaviour."@en ;
    rdfs:domain ontosage:SavingMeasure ;
    rdfs:range xsd:string .
```
{% endraw %}
