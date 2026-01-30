import { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

interface Article {
    title: string;
    description: string;
    url: string;
    source: {
        name: string;
    };
    publishedAt: string;
}

function NewsAggregator() {
    const [articles, setArticles] = useState<Article[]>([]);

    const API_KEY = '1039fbb53775829265f50fedf42b4039';

    useEffect(() => {
        fetchNews();
    }, []);

    async function fetchNews() {
        try {
            const response = await fetch(
                `https://gnews.io/api/v4/top-headlines?token=${API_KEY}&lang=en`
            );
            const data = await response.json();
            if (data.articles) {
                setArticles(data.articles);
            }
        } catch (error) {
            console.error('Error fetching news:', error);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>News Aggregator</Text>

            <ScrollView style={styles.newsContainer}>
                {articles.map((article, index) => (
                    <View key={index} style={styles.articleCard}>
                        <Text style={styles.articleTitle}>{article.title}</Text>
                        <Text style={styles.articleDescription}>{article.description}</Text>
                        <Text style={styles.articleAuthor}>
                            {article.source.name} • {new Date(article.publishedAt).toLocaleDateString()}
                        </Text>
                    </View>
                ))}
            </ScrollView>
        </View>
    );
}

export default NewsAggregator;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
        paddingTop: 50,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: 'white',
        textAlign: 'center',
        marginBottom: 20,
    },
    newsContainer: {
        flex: 1,
        paddingHorizontal: 15,
    },
    articleCard: {
        backgroundColor: '#1a1a1a',
        padding: 15,
        marginBottom: 15,
        borderRadius: 10,
        borderLeftWidth: 3,
        borderLeftColor: 'orange',
    },
    articleTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white',
        marginBottom: 8,
    },
    articleDescription: {
        fontSize: 14,
        color: '#ccc',
        marginBottom: 8,
    },
    articleAuthor: {
        fontSize: 12,
        color: '#888',
    },
});
