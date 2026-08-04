// prisma/seed.js
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Clean existing data (order matters due to foreign keys)
  await prisma.recipe.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.user.deleteMany();

  console.log('Cleared existing data.');

  // Create tags
  const tagTraditional = await prisma.tag.create({ data: { name: 'traditional' } });
  const tagQuick = await prisma.tag.create({ data: { name: 'quick' } });
  const tagVegetarian = await prisma.tag.create({ data: { name: 'vegetarian' } });
  const tagSpicy = await prisma.tag.create({ data: { name: 'spicy' } });
  const tagWeekend = await prisma.tag.create({ data: { name: 'weekend' } });
  const tagStreetFood = await prisma.tag.create({ data: { name: 'street-food' } });
  const tagBreakfast = await prisma.tag.create({ data: { name: 'breakfast' } });

  console.log('Created 7 tags.');

  // Create users with profiles and recipes
  const wanjiku = await prisma.user.create({
    data: {
      name: 'Wanjiku Kamau',
      email: 'wanjiku@example.com',
      bio: 'Home cook from Nairobi. I grew up watching my grandmother cook and I have been perfecting her recipes ever since.',
      profile: {
        create: {
          location: 'Nairobi, Kenya',
          website: 'https://wanjiku-cooks.co.ke',
        },
      },
      recipes: {
        create: [
          {
            title: 'Ugali',
            description: 'The staple food of Kenya. Every meal in a Kenyan home is incomplete without a well-made ugali. Simple to make but requires technique to get the right consistency -- not too soft, not too hard.',
            ingredients: [
              '2 cups maize flour (sifted)',
              '3 cups water',
              'Pinch of salt',
            ],
            instructions: 'Bring water to a rolling boil in a heavy-bottomed sufuria. Add a pinch of salt. Reduce heat to medium. Gradually sprinkle in maize flour while stirring continuously with a wooden mwiko. Keep adding flour and stirring vigorously -- this is where the technique matters. The mixture should become thick and pull away from the sides of the pot. Press and fold the ugali with the mwiko for 2-3 more minutes on low heat. Turn onto a plate and shape into a dome. Serve immediately with sukuma wiki, nyama choma, or any stew.',
            cookTime: 20,
            servings: 4,
            category: 'Main Dish',
            tags: {
              connect: [
                { id: tagTraditional.id },
                { id: tagQuick.id },
                { id: tagVegetarian.id },
              ],
            },
          },
          {
            title: 'Chapati',
            description: 'Kenyan-style flatbread. Flaky, layered, and slightly crispy on the outside. Perfect with stew, beans, or just a cup of chai.',
            ingredients: [
              '3 cups all-purpose flour',
              '1 cup warm water',
              '3 tablespoons vegetable oil',
              '1 teaspoon salt',
              '1 teaspoon sugar',
            ],
            instructions: 'Mix flour, salt, and sugar in a large bowl. Make a well in the centre and add warm water gradually. Knead the dough for 10 minutes until smooth and elastic. Add 1 tablespoon oil and knead for another 2 minutes. Cover with a damp cloth and rest for 30 minutes. Divide dough into 8 equal balls. Roll each ball into a thin circle on a floured surface. Brush with oil and sprinkle with a little flour. Roll up into a tight log, then coil into a spiral. Flatten and roll out again into a circle. Cook on a hot, lightly oiled pan for 2-3 minutes per side until golden brown with slight char marks.',
            cookTime: 45,
            servings: 8,
            category: 'Bread',
            tags: {
              connect: [
                { id: tagTraditional.id },
              ],
            },
          },
          {
            title: 'Sukuma Wiki',
            description: 'Sauteed collard greens. The name means "push the week" because it is affordable enough to eat every day. A staple side dish served alongside ugali across Kenya.',
            ingredients: [
              '1 large bunch collard greens (sukuma wiki)',
              '2 medium tomatoes, diced',
              '1 large onion, thinly sliced',
              '2 tablespoons cooking oil',
              'Salt to taste',
              '1 teaspoon royco (optional)',
            ],
            instructions: 'Wash the sukuma wiki thoroughly. Remove the thick centre stems and chop the leaves into thin strips. Heat oil in a wide pan over medium heat. Add onions and cook until soft and translucent, about 3 minutes. Add tomatoes and cook until they break down into a sauce, about 4 minutes. Add the chopped sukuma wiki, stir to coat with the tomato mixture. Cover and cook for 5-7 minutes, stirring occasionally. The greens should be tender but still bright green -- do not overcook. Season with salt and royco if using. Serve with ugali.',
            cookTime: 15,
            servings: 4,
            category: 'Side Dish',
            tags: {
              connect: [
                { id: tagTraditional.id },
                { id: tagQuick.id },
                { id: tagVegetarian.id },
              ],
            },
          },
          {
            title: 'Mandazi',
            description: 'East African doughnuts. Lightly sweetened, flavoured with coconut milk and cardamom. Eaten for breakfast or as a snack with chai.',
            ingredients: [
              '3 cups all-purpose flour',
              '1/2 cup sugar',
              '1/2 cup coconut milk',
              '1 egg',
              '1 teaspoon cardamom powder',
              '2 teaspoons baking powder',
              'Oil for deep frying',
            ],
            instructions: 'Mix flour, sugar, baking powder, and cardamom in a bowl. Beat the egg and add to the mixture with coconut milk. Knead into a soft dough, adding warm water if needed. The dough should not be sticky. Cover and rest for 1 hour. Roll out the dough on a floured surface to about 1cm thickness. Cut into triangles or desired shapes. Heat oil in a deep pot to 170 degrees C. Fry mandazi in batches, turning once, until golden brown on both sides (about 3-4 minutes per batch). Drain on paper towels. Serve warm or at room temperature.',
            cookTime: 40,
            servings: 12,
            category: 'Snack',
            tags: {
              connect: [
                { id: tagBreakfast.id },
                { id: tagStreetFood.id },
                { id: tagVegetarian.id },
              ],
            },
          },
        ],
      },
    },
  });

  console.log(`Created user: ${wanjiku.name} with recipes.`);

  const ochieng = await prisma.user.create({
    data: {
      name: 'Ochieng Otieno',
      email: 'ochieng@example.com',
      bio: 'Chef from Kisumu. Specializing in Nyanza cuisine and Lake Victoria fish dishes.',
      profile: {
        create: {
          location: 'Kisumu, Kenya',
        },
      },
      recipes: {
        create: [
          {
            title: 'Nyama Choma',
            description: 'Kenyan grilled meat, usually goat or beef. The undisputed king of Kenyan social eating. Best enjoyed with friends at a nyama choma joint on a Saturday afternoon.',
            ingredients: [
              '1 kg goat ribs or leg',
              '2 lemons, juiced',
              'Salt to taste',
              'Coarsely ground black pepper',
              'Kachumbari for serving',
            ],
            instructions: 'Cut meat into large pieces, keeping the bone in for flavour. Season generously with salt and black pepper. Squeeze lemon juice over the meat and rub it in. Let it marinate for at least 30 minutes, preferably 1 hour. Light your charcoal grill and let the coals turn white-grey. Place the meat on the grill, not too close to the coals. Turn every 5-7 minutes, basting with any remaining lemon juice. The meat should cook slowly -- rushing it with high heat makes it tough. Total grilling time is 30-45 minutes depending on thickness. The outside should have a slight char while the inside remains juicy and tender. Serve immediately with ugali, kachumbari, and cold drinks.',
            cookTime: 60,
            servings: 6,
            category: 'Main Dish',
            tags: {
              connect: [
                { id: tagTraditional.id },
                { id: tagWeekend.id },
              ],
            },
          },
          {
            title: 'Pilau',
            description: 'Kenyan spiced rice. Fragrant with cumin, cardamom, and cinnamon. Served at celebrations, weddings, and holidays. The secret is in the caramelized onions.',
            ingredients: [
              '2 cups basmati rice',
              '500g beef, cubed',
              '2 large onions, thinly sliced',
              '3 tomatoes, blended',
              '2 tablespoons pilau masala',
              '1 teaspoon cumin seeds',
              '3 cardamom pods',
              '1 cinnamon stick',
              '4 cups beef stock',
              '3 tablespoons oil',
              'Salt to taste',
            ],
            instructions: 'Wash basmati rice in cold water until the water runs clear. Soak for 30 minutes and drain. Heat oil in a heavy-bottomed pot over medium heat. Add cumin seeds, cardamom pods, and cinnamon stick. Fry for 30 seconds until fragrant. Add onions and fry, stirring frequently, until deeply caramelized and dark brown -- this takes 15-20 minutes and is the most important step. Do not rush it. Add meat and brown on all sides. Add blended tomatoes and pilau masala. Cook for 5 minutes. Pour in beef stock and bring to a boil. Add the drained rice, stir once, and bring back to a boil. Reduce heat to the lowest setting, cover with a tight-fitting lid, and cook for 20 minutes. Do not open the lid. Turn off heat and let it sit covered for 5 more minutes. Fluff gently with a fork and serve.',
            cookTime: 60,
            servings: 6,
            category: 'Main Dish',
            tags: {
              connect: [
                { id: tagTraditional.id },
                { id: tagWeekend.id },
                { id: tagSpicy.id },
              ],
            },
          },
          {
            title: 'Tilapia Fry',
            description: 'Fresh tilapia from Lake Victoria, deep fried until golden and crispy. A Kisumu classic.',
            ingredients: [
              '2 whole tilapia, cleaned and scored',
              '1 lemon, juiced',
              '1 teaspoon salt',
              '1/2 teaspoon black pepper',
              '1/2 teaspoon turmeric',
              'Oil for deep frying',
              'Fresh dhania (cilantro) for garnish',
            ],
            instructions: 'Clean the tilapia and make diagonal cuts on both sides. Rub with lemon juice, salt, pepper, and turmeric. Let it sit for 15 minutes. Heat oil in a deep pan until a small piece of bread sizzles when dropped in. Carefully place the fish in the hot oil. Fry for 5-7 minutes per side until the skin is golden and crispy. Drain on paper towels. Garnish with fresh dhania. Serve with ugali and kachumbari.',
            cookTime: 30,
            servings: 4,
            category: 'Main Dish',
            tags: {
              connect: [
                { id: tagTraditional.id },
              ],
            },
          },
        ],
      },
    },
  });

  console.log(`Created user: ${ochieng.name} with recipes.`);

  const amina = await prisma.user.create({
    data: {
      name: 'Amina Wafula',
      email: 'amina@example.com',
      bio: 'Food enthusiast from Mombasa. I love coastal Swahili cuisine.',
      profile: {
        create: {
          location: 'Mombasa, Kenya',
        },
      },
      recipes: {
        create: [
          {
            title: 'Biryani ya Pwani',
            description: 'Coastal Kenyan biryani. Rich, layered rice with meat and aromatic spices. A Mombasa celebration dish.',
            ingredients: [
              '3 cups basmati rice',
              '500g beef or chicken',
              '2 onions, sliced',
              '2 tomatoes, chopped',
              '1 cup yoghurt',
              '2 tablespoons biryani masala',
              '1 teaspoon saffron or turmeric',
              'Fresh mint and dhania',
              'Ghee or oil',
              'Salt to taste',
            ],
            instructions: 'Marinate meat in yoghurt and biryani masala for 2 hours. Cook rice until 70 percent done, drain. Fry onions until golden. Brown the marinated meat. Layer in a heavy pot: meat, rice, fried onions, mint, dhania. Sprinkle saffron milk over the top. Cover tightly and cook on very low heat for 25 minutes. Do not stir -- the layers are the point. Serve with kachumbari and a squeeze of lemon.',
            cookTime: 90,
            servings: 8,
            category: 'Main Dish',
            tags: {
              connect: [
                { id: tagTraditional.id },
                { id: tagWeekend.id },
                { id: tagSpicy.id },
              ],
            },
          },
          {
            title: 'Mahamri',
            description: 'Swahili spiced doughnuts from the coast. Similar to mandazi but with coconut milk and cardamom. A Mombasa breakfast staple.',
            ingredients: [
              '2 cups all-purpose flour',
              '1/2 cup coconut milk',
              '1/4 cup sugar',
              '1 teaspoon yeast',
              '1 teaspoon cardamom powder',
              'Oil for deep frying',
            ],
            instructions: 'Dissolve yeast in warm coconut milk with a pinch of sugar. Let it sit for 10 minutes until frothy. Mix flour, sugar, and cardamom. Add the yeast mixture and knead into a soft dough. Cover and let it rise for 1 hour. Roll out and cut into triangles. Deep fry in hot oil until golden brown on both sides. Serve with chai ya tangawizi (ginger tea).',
            cookTime: 30,
            servings: 10,
            category: 'Snack',
            tags: {
              connect: [
                { id: tagBreakfast.id },
                { id: tagStreetFood.id },
                { id: tagTraditional.id },
              ],
            },
          },
          {
            title: 'Kachumbari',
            description: 'Fresh tomato and onion salsa. Served alongside almost every Kenyan meat dish. No nyama choma is complete without it.',
            ingredients: [
              '4 ripe tomatoes, diced',
              '1 red onion, finely chopped',
              '1 hot green pepper (optional), minced',
              'Juice of 1 lemon',
              'Fresh dhania (cilantro), chopped',
              'Salt to taste',
            ],
            instructions: 'Dice tomatoes into small cubes. Finely chop the red onion -- soak in cold water for 5 minutes first if you want it milder. Mince the green pepper if using. Combine everything in a bowl. Add lemon juice, chopped dhania, and salt. Toss gently. Let it sit for 10 minutes before serving so the flavours come together. Serve fresh -- kachumbari does not keep well overnight.',
            cookTime: 10,
            servings: 6,
            category: 'Side Dish',
            tags: {
              connect: [
                { id: tagQuick.id },
                { id: tagVegetarian.id },
                { id: tagTraditional.id },
              ],
            },
          },
        ],
      },
    },
  });

  console.log(`Created user: ${amina.name} with recipes.`);

  // Print summary
  const userCount = await prisma.user.count();
  const recipeCount = await prisma.recipe.count();
  const tagCount = await prisma.tag.count();

  console.log('\nSeeding complete!');
  console.log(`  Users: ${userCount}`);
  console.log(`  Recipes: ${recipeCount}`);
  console.log(`  Tags: ${tagCount}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });