---
title: "ontosage:SavingMeasure"
layout: post
permalink: /ontology/class/SavingMeasure/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Classes]({{ '/docs/ontology-browser/' | relative_url }}#class-hierarchy) › SavingMeasure

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#SavingMeasure` |
| Label | Saving measure |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

One change made, planned or turned down in order to use less energy or water: what it is, its cost, what it was expected to save in a year, and what it was measured to save where that has been measured. Answers 'how much have we saved', 'what else could we do to use less', 'was it worth it' and 'what does it cost'. An expected saving is never a measured one.

## Examples

- how can the building be made greener, more eco-friendly or more sustainable? -&gt; SavingMeasure; those proposed or planned are what could still be done.
- how can we cut our bills, waste less energy or lower our carbon footprint? -&gt; SavingMeasure by moneySavedPerYear or by what it saves.
- how much energy did the new lights save? -&gt; SavingMeasure for the lamps; read measuredSavingPerYear, and expectedSavingPerYear only as the estimate.

## Lay terms

Plain-language phrases declared on this term with `ontosage:layTerms`. A question that contains one of them can be matched to this term. (12)

`efficiency measures`, `energy efficiency improvements`, `energy efficiency measures`, `energy saved`, `energy saving measures`, `energy savings`, `how much have we saved`, `money saved`, `payback time`, `saving measure`, `saving measures`, `water saved`

## Class hierarchy

Superclasses:

- [`ontosage:Record`]({{ '/ontology/class/Record/' | relative_url }}) › **`ontosage:SavingMeasure`**

Subclasses: none.

## Properties

Properties whose `rdfs:domain` is this class or one of its superclasses.

| Property | Kind | Range | Domain |
|---|---|---|---|
| [`ontosage:expectedSavingPerYear`]({{ '/ontology/property/expectedSavingPerYear/' | relative_url }}) | datatype | `xsd:decimal` | this class |
| [`ontosage:measureArea`]({{ '/ontology/property/measureArea/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:measureCost`]({{ '/ontology/property/measureCost/' | relative_url }}) | datatype | `xsd:decimal` | this class |
| [`ontosage:measureCurrency`]({{ '/ontology/property/measureCurrency/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:measureDoneOn`]({{ '/ontology/property/measureDoneOn/' | relative_url }}) | datatype | `xsd:date` | this class |
| [`ontosage:measuredSavingPerYear`]({{ '/ontology/property/measuredSavingPerYear/' | relative_url }}) | datatype | `xsd:decimal` | this class |
| [`ontosage:measurePlannedFor`]({{ '/ontology/property/measurePlannedFor/' | relative_url }}) | datatype | `xsd:date` | this class |
| [`ontosage:measureSaves`]({{ '/ontology/property/measureSaves/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:measureSystem`]({{ '/ontology/property/measureSystem/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:measureUnit`]({{ '/ontology/property/measureUnit/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:moneySavedPerYear`]({{ '/ontology/property/moneySavedPerYear/' | relative_url }}) | datatype | `xsd:decimal` | this class |
| [`ontosage:paybackYears`]({{ '/ontology/property/paybackYears/' | relative_url }}) | datatype | `xsd:decimal` | this class |
| [`ontosage:savingMeasuredHow`]({{ '/ontology/property/savingMeasuredHow/' | relative_url }}) | datatype | `xsd:string` | this class |

## Record document mapping

Record documents of type `saving_measure` are lifted into instances of this class ([mapping]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#saving_measure)).

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .

ontosage:SavingMeasure a owl:Class ;
    rdfs:label "Saving measure"@en ;
    ontosage:layTerms "efficiency measures",
        "energy efficiency improvements",
        "energy efficiency measures",
        "energy saved",
        "energy saving measures",
        "energy savings",
        "how much have we saved",
        "money saved",
        "payback time",
        "saving measure",
        "saving measures",
        "water saved" ;
    rdfs:comment "One change made, planned or turned down in order to use less energy or water: what it is, its cost, what it was expected to save in a year, and what it was measured to save where that has been measured. Answers 'how much have we saved', 'what else could we do to use less', 'was it worth it' and 'what does it cost'. An expected saving is never a measured one."@en ;
    rdfs:subClassOf ontosage:Record ;
    skos:example "how can the building be made greener, more eco-friendly or more sustainable? -> SavingMeasure; those proposed or planned are what could still be done.",
        "how can we cut our bills, waste less energy or lower our carbon footprint? -> SavingMeasure by moneySavedPerYear or by what it saves.",
        "how much energy did the new lights save? -> SavingMeasure for the lamps; read measuredSavingPerYear, and expectedSavingPerYear only as the estimate." .
```
{% endraw %}
