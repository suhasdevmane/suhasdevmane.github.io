---
title: "ontosage:measureCurrency"
layout: post
permalink: /ontology/property/measureCurrency/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Properties]({{ '/docs/ontology-browser/' | relative_url }}#property-index) › measureCurrency

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#measureCurrency` |
| Label | currency |
| Kind | datatype property |
| Domain | [`ontosage:SavingMeasure`]({{ '/ontology/class/SavingMeasure/' | relative_url }}) |
| Range | `xsd:string` |
| Inverse | none declared |
| Sub-property of | none |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

The currency of the cost and of the money saved.

## Used in record document mappings

| Record type | Column | Datatype |
|---|---|---|
| [`saving_measure`]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#saving_measure) | `currency` | `xsd:string` |

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix xsd: <http://www.w3.org/2001/XMLSchema#> .

ontosage:measureCurrency a owl:DatatypeProperty ;
    rdfs:label "currency"@en ;
    rdfs:comment "The currency of the cost and of the money saved."@en ;
    rdfs:domain ontosage:SavingMeasure ;
    rdfs:range xsd:string .
```
{% endraw %}
