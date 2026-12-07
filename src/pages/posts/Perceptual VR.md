---
layout: ../../layouts/Post.astro
order: 2
category: lecture
label: Lecture Homework 2
title: Perceptual VR
description: Virtual Reality experiences that engage senses other than vision.
sidebarNote: How can we taste food in VR without actually eating it?
lede: 'Virtual Dining: From Taste to Texture'
---

Eating is a multisensory experience that involves vision, hearing, taste, smell, and touch. However, most VR experiences focus on visual and auditory feedback, while other senses, especially taste and food texture, remain difficult to simulate. How can we taste food in VR without actually eating it? This blog post explores two studies that handle this question from different approaches: Miniaturized, Portable Gustation Interfaces for VR/AR/MR (2024), which offers taste and smell feedback, and VirCHEW Reality (2025), which simulates food textures by kinesthetic feedback.
## 1. Miniaturized, Portable Gustation Interfaces for VR/AR/MR

<figure class="post-figure">
  <img src="../../images/PerceptualVR/gustation_interface.jpg" width="1200" height="750" alt="A VR headset user licking a taste device, with diagrams of the feedback loop and taste generators">
</figure>

### Device and mechanism

The authors developed three versions of a lollipop-shaped device with 2, 5, and 9 taste generators. The device with nine taste generators weighs only 15.2 g and offers nine different flavors: sugar, salt, citric acid, cherry, passion fruit, green tea, milk, durian, and grapefruit.

The substances that produce these tastes are stored in food-grade agarose hydrogels. The device uses a method called iontophoresis, which uses an electric field to move these substances from inside the hydrogels to the surface. Users can experience different tastes simply by licking the device. The system can control how quickly and how much of each substance is released by changing the voltage and how long it is used. And each taste generator can be controlled separately.

Unlike traditional methods that use electricity to stimulate the tongue, this device uses electricity to release taste substances from the hydrogels without passing current directly through the user's tongue. This makes the device safer to use.

To improve the virtual eating experience, the authors also developed a device that combines nine taste generators and seven smell generators, allowing users to experience both taste and smell at the same time.

### VR Experience

Users wear a VR headset and hold the lollipop-shaped device in their hands. When they interact with virtual food, the system activates the corresponding taste or smell generators. Users can experience different flavors by licking the device.
The authors show two different VR/MR applications:

#### Virtual Shopping (VR)

Users can walk around a virtual shop and select different foods, such as passion fruit, green tea, and grapefruit. When users select a food, they can taste it through the device. This allows users to try different flavors before buying virtual products, making the shopping experience more realistic.

#### Multisensory Education (MR)

In this demo, a mother teaches her child about the tastes and smells of different foods. Users can see virtual lollipops and select different flavors through hand tracking. They can experience both the taste and smell of the selected food through the device.

This allows children to learn about different foods not only by seeing them but also by tasting and smelling them.

<div class="post-figure-row">
  <figure class="post-figure">
    <img src="../../images/PerceptualVR/gustation_virtual_shopping.png" width="704" height="472" alt="A headset user browsing products on virtual shelves">
    <figcaption>Virtual shopping with the gustation interface.</figcaption>
  </figure>
  <figure class="post-figure">
    <img src="../../images/PerceptualVR/gustation_mr_education.png" width="1474" height="462" alt="A mother and children using virtual lollipops alongside a diagram of the five sensory channels">
    <figcaption>Multisensory education in mixed reality.</figcaption>
  </figure>
</div>

### Sensory modalities and evaluation

This study mainly focuses on two senses: gustation (taste) and olfaction (smell). Taste allows users to experience different flavors, while smell provides additional information that helps users recognize food.

To explore how these two senses work together, the authors conducted a user study with 20 participants. They were divided into two groups of 10. One group received only taste feedback, while the other received both taste and smell feedback. Participants were asked to identify nine different flavors.

The results showed that the average recognition rate increased from 67% to 76% when smell was added. However, the average response time also increased slightly, from 9.91 to 10.46 seconds.

These results suggest that combining taste and smell can help users better recognize food flavors and create a richer virtual eating experience.

## 2. VirCHEW Reality

<figure class="post-figure">
  <img src="../../images/PerceptualVR/virchew_eating_experience.jpeg" width="4000" height="2250" alt="A participant wearing the VirCHEW device and a VR headset while picking up virtual food">
</figure>

### Device and mechanism

The authors developed VirCHEW Reality, a face-worn haptic device that allows users to feel different food textures without eating real food. Instead of placing a device inside the mouth, it applies forces to the user's jaw from outside.

The device contains three air chambers made from syringes, air pumps, a pressure sensor, and a sensor that tracks jaw movements. By pumping air into or out of the chambers, the system changes the air pressure to create resistance when users open or close their mouths.

The system can simulate three main food texture properties:

- Hardness: When users close their mouths, the device provides resistance. When the mouth opening reaches 20% of its maximum, the resistance is quickly released. This simulates the feeling of breaking hard food, such as candy or crackers.

- Cohesiveness: The system first pumps air into the chambers and then seals them. As users close their mouths, the air inside is compressed, gradually increasing the resistance. This simulates the feeling of chewing food such as gummy candy.

- Stickiness: The system creates negative air pressure inside the chambers, making it harder for users to open their mouths. This simulates the feeling of sticky food, such as toffee, sticking to the teeth.

<figure class="post-figure">
  <img src="../../images/PerceptualVR/virchew_texture_mechanisms.png" width="1881" height="836" alt="Force and air pressure diagrams for hardness, cohesiveness, and stickiness">
  <figcaption>How VirCHEW Reality simulates three food texture properties.</figcaption>
</figure>

By changing the air pressure and controlling when the force is applied or released, the system can simulate different types and levels of food texture.


### VR Experience
Users wear a VR headset together with the VirCHEW Reality device. They can pick up virtual food through hand tracking and bring it to their mouths. As they chew, the device provides force feedback based on the texture of virtual food.
The authors show three different VR applications:

#### Social Eating in VR

Users can share a virtual meal with others. While eating different virtual foods, they can feel different food textures through the device. This makes virtual dining feel closer to eating together in real life.

#### Healthcare

In this demo, users follow instructions in VR and chew each virtual food for five seconds. The system provides resistance during chewing, showing its potential for chewing rehabilitation training without real food.

#### Food Design

Users can change the hardness, cohesiveness, and stickiness of virtual food using three sliders. They can then experience different food textures without making real food samples. This could help food designers explore new food textures.

<figure class="post-figure">
  <img src="../../images/PerceptualVR/virchew_applications.jpg" width="6432" height="1200" alt="Three VirCHEW Reality application scenes for social eating, healthcare, and food design">
  <figcaption>Three VirCHEW Reality applications: social eating, healthcare, and food design.</figcaption>
</figure>

### Kinesthesia and evaluation

The main sensory modality explored in this paper is kinesthesia, which is the sense of body movement and the effort needed to move. During eating, we can feel the resistance of food through the movement of our jaw. VirCHEW Reality recreates this feeling by applying different forces to the jaw, allowing users to feel food textures without real food.

The authors conducted three user studies, each with 12 participants, to evaluate the system.

#### Study 1: Force Perception

The first study tested whether users could tell the difference between different levels of force feedback. The results showed that users could distinguish different force levels, allowing the system to simulate food textures at low, medium, and high levels.

#### Study 2: Food Texture Matching

In the second study, participants compared the textures of nine real foods with the force feedback provided by the device. The results showed that different force levels could be matched to different food textures, although the accuracy varied across foods and participants.

#### Study 3: VR Eating Experience

In the third study, participants experienced virtual eating under three different conditions:

- No force feedback.

- Random force feedback that did not necessarily match the virtual food.

- Force feedback that matched the texture of the virtual food.
The results showed that matching force feedback made chewing feel more natural and realistic. It also helped users distinguish different food textures.


Interestingly, three participants found that random force feedback could sometimes be more fun because it created unusual eating experiences that were not possible with real food.

These findings suggest that kinesthetic feedback can not only make virtual eating more realistic but also create new sensory experiences beyond real-world eating.

## Discussion and reflection

What is interesting about these two studies is that they explore the same experience from different sensory perspectives. The first study focuses on taste and smell, while VirCHEW Reality focuses on food texture. Combining these two systems could create a more complete virtual eating experience.

However, even if the two systems are combined, it would still be difficult to fully recreate the experience of eating real food. For example, food can break into small pieces, change shape, or melt in the mouth. Although VirCHEW Reality can simulate changes in chewing resistance, it cannot recreate these physical changes inside the mouth. Food texture also changes over time as we chew, which makes it more difficult to simulate.

Another potential problem is hygiene. Since users need to lick the taste device, it comes into direct contact with their mouths and saliva. If the device is shared by different users, cleaning and replacing the parts that touch the mouth could become important issues, especially in public VR experiences.

On the other hand, it is interesting that some participants in the VirCHEW Reality study enjoyed random force feedback. This suggests that a more realistic experience does not necessarily mean a better user experience. Unexpected sensory feedback may bring surprise and encourage users to explore.

For example, users could experience a strawberry with the texture of a hard candy or a piece of chocolate with the taste of a lemon. Such unusual combinations could create new and playful eating experiences that are difficult to achieve in real life.

The design of sensory feedback should depend on the purpose of the VR application. For virtual shopping, realistic and accurate feedback may be more important. However, for games and entertainment, unexpected sensory feedback could make the experience more creative and enjoyable. Therefore, VR should not only aim to recreate reality but also explore new sensory experiences beyond reality.

## Conclusion

Eating is a multisensory experience that cannot be fully recreated through sight and hearing alone. Taste and smell help users recognize different food flavors, while kinesthetic feedback allows users to feel food textures during chewing. Adding these senses to VR can make virtual eating feel more natural, realistic, and immersive. Although current technologies still have limitations, these two studies show the potential of multisensory feedback not only to recreate real-world experiences but also to create new experiences beyond reality.

## References

### [1] Miniaturized, Portable Gustation Interfaces for VR/AR/MR

Paper: [https://doi.org/10.1073/pnas.2412116121](https://doi.org/10.1073/pnas.2412116121)

Video: https://arstechnica.com/science/2024/11/licking-this-lollipop-will-let-you-taste-virtual-flavors/

### [2] VirCHEW Reality: On-Face Kinesthetic Feedback for Enhancing Food-Intake Experience in Virtual Reality 

Paper: [https://doi.org/10.1145/3721238.3730694](https://doi.org/10.1145/3721238.3730694)

Video: https://www.youtube.com/watch?v=s-c_svMOjBQ
