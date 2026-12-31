---
title: "ontosage:BuildingFunction"
layout: post
permalink: /ontology/class/BuildingFunction/
---

[Ontology Browser]({{ '/docs/ontology-browser/' | relative_url }}) › [Classes]({{ '/docs/ontology-browser/' | relative_url }}#class-hierarchy) › BuildingFunction

| Field | Value |
|---|---|
| IRI | `http://ontosage.org/capabilities#BuildingFunction` |
| Label | Building function |
| Defined in | [`ontology/ontosage_schema.ttl`](https://github.com/suhasdevmane/OntoSage/blob/main/ontology/ontosage_schema.ttl) |

## Definition

One thing the building or its systems can or cannot do: whether the function is in place, how it works, what sets it off, whether it acts by itself, who controls it and its limits. Answers 'does the building ...', 'can the building ...', 'what happens when ...' and 'will anybody be told if ...'. A function recorded as not in place is an answer; a function without a row is not recorded.

## Examples

- does the building bring in more fresh air when a room gets stuffy? -&gt; BuildingFunction for demand-controlled ventilation; read functionInPlace, howItWorks and functionActsWhen.

## Lay terms

Plain-language phrases declared on this term with `ontosage:layTerms`. A question that contains one of them can be matched to this term. (9)

`automation functions`, `building function`, `building functions`, `does the building automatically`, `smart function`, `smart functions`, `smart readiness`, `what can the building do`, `what the building can do`

## Class hierarchy

Superclasses:

- [`ontosage:Record`]({{ '/ontology/class/Record/' | relative_url }}) › **`ontosage:BuildingFunction`**

Subclasses: none.

## Properties

Properties whose `rdfs:domain` is this class or one of its superclasses.

| Property | Kind | Range | Domain |
|---|---|---|---|
| [`ontosage:functionActs`]({{ '/ontology/property/functionActs/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:functionActsWhen`]({{ '/ontology/property/functionActsWhen/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:functionAskedAs`]({{ '/ontology/property/functionAskedAs/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:functionControlledBy`]({{ '/ontology/property/functionControlledBy/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:functionInPlace`]({{ '/ontology/property/functionInPlace/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:functionLimit`]({{ '/ontology/property/functionLimit/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:functionReference`]({{ '/ontology/property/functionReference/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:functionSystem`]({{ '/ontology/property/functionSystem/' | relative_url }}) | datatype | `xsd:string` | this class |
| [`ontosage:howItWorks`]({{ '/ontology/property/howItWorks/' | relative_url }}) | datatype | `xsd:string` | this class |

## Record document mapping

Record documents of type `building_function` are lifted into instances of this class ([mapping]({{ '/ontology/vocabulary/record-document-mappings/' | relative_url }}#building_function)).

## Turtle

{% raw %}
```turtle
@prefix ontosage: <http://ontosage.org/capabilities#> .
@prefix owl: <http://www.w3.org/2002/07/owl#> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .

ontosage:BuildingFunction a owl:Class ;
    rdfs:label "Building function"@en ;
    ontosage:layTerms "automation functions",
        "building function",
        "building functions",
        "does the building automatically",
        "smart function",
        "smart functions",
        "smart readiness",
        "what can the building do",
        "what the building can do" ;
    rdfs:comment "One thing the building or its systems can or cannot do: whether the function is in place, how it works, what sets it off, whether it acts by itself, who controls it and its limits. Answers 'does the building ...', 'can the building ...', 'what happens when ...' and 'will anybody be told if ...'. A function recorded as not in place is an answer; a function without a row is not recorded."@en ;
    rdfs:subClassOf ontosage:Record ;
    skos:example "does the building bring in more fresh air when a room gets stuffy? -> BuildingFunction for demand-controlled ventilation; read functionInPlace, howItWorks and functionActsWhen." .
```
{% endraw %}
