---
title: "ontosage:measureUnit"
layout: post
permalink: /ontology/property/measureUnit/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › measureUnit

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#measureUnit` |
| Label | unit |
| Kind | datatype property |
| Domain | [`ontosage:SavingMeasure`]({{ '/ontology/class/SavingMeasure/' | relative_url }}) |
| Range | `xsd:string` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The unit of the two savings, such as kWh or m3.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`saving_measure`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#saving_measure) | `unit` | `xsd:string` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:measureUnit a owl:DatatypeProperty ;
    rdfs:label "unit"@en ;
    rdfs:comment "The unit of the two savings, such as kWh or m3."@en ;
    rdfs:domain ontosage:SavingMeasure ;
    rdfs:range xsd:string .
```
{% endraw %}
